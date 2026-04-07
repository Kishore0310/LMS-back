const { readFile } = require('fs/promises')
const path = require('path')
const Leave = require('../models/Leave')
const Professor = require('../models/Professor')
const Hod = require('../models/Hod')
const AppError = require('../utils/appError')
const { APPROVAL_ORDER, createPendingApprovals } = require('../constants/leave')

const dataFile = path.join(__dirname, '..', '..', 'data', 'leaves.json')

function resolveNextStage(currentStage) {
  const index = APPROVAL_ORDER.indexOf(currentStage)
  return index === -1 ? null : APPROVAL_ORDER[index + 1] || null
}

async function getNextLeaveId() {
  const allIds = await Leave.find({}, { id: 1, _id: 0 }).lean()
  const numericIds = allIds
    .map((leave) => Number.parseInt(String(leave.id).replace('LV-', ''), 10))
    .filter(Number.isFinite)

  const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 2400
  return `LV-${maxId + 1}`
}

async function ensureSeedData() {
  const count = await Leave.countDocuments()
  if (count > 0) {
    return
  }

  const raw = await readFile(dataFile, 'utf8')
  const parsedLeaves = JSON.parse(raw)
  const normalizedLeaves = parsedLeaves.map((leave) => ({
    ...leave,
    submittedAt: leave.submittedAt ? new Date(leave.submittedAt) : new Date(),
    approvals: {
      ...createPendingApprovals(),
      ...(leave.approvals || {}),
    },
  }))

  await Leave.insertMany(normalizedLeaves)
}

async function listLeaves(query = {}) {
  return Leave.find(query).sort({ submittedAt: -1 }).lean()
}

async function listProfessors() {
  return Professor.find({}, { name: 1, email: 1, department: 1, _id: 0 }).lean()
}

async function listHods() {
  return Hod.find({}, { name: 1, email: 1, department: 1, _id: 0 }).lean()
}

async function findLeaveById(id) {
  const leave = await Leave.findOne({ id }).lean()

  if (!leave) {
    throw new AppError('Leave request not found.', 404)
  }

  return leave
}

async function createLeave(payload) {
  const leave = await Leave.create({
    ...payload,
    id: await getNextLeaveId(),
    submittedAt: new Date(),
    status: 'Pending',
    currentStage: APPROVAL_ORDER[0],
    approvals: createPendingApprovals(),
  })

  return leave.toJSON()
}

async function applyLeaveAction(id, role, decision, actorEmail) {
  const leave = await Leave.findOne({ id })

  if (!leave) {
    throw new AppError('Leave request not found.', 404)
  }

  if (leave.status !== 'Pending') {
    throw new AppError('This leave request has already been finalized.', 409)
  }

  if (leave.currentStage !== role) {
    throw new AppError(`This request is currently awaiting ${leave.currentStage} approval.`, 409)
  }

  const assignedEmail = role === 'Professor' ? leave.assignedProfessor : role === 'HOD' ? leave.assignedHod : null
  if (assignedEmail && assignedEmail !== actorEmail.toLowerCase()) {
    throw new AppError('You are not assigned to review this leave request.', 403)
  }
  if (leave.approvals[role] !== 'Pending') {
    throw new AppError(`${role} has already reviewed this request.`, 409)
  }

  leave.approvals.set(role, decision)

  if (decision === 'Rejected') {
    leave.status = 'Rejected'
    leave.currentStage = 'Completed'
  } else {
    const nextStage = resolveNextStage(role)

    if (nextStage) {
      leave.currentStage = nextStage
    } else {
      leave.status = 'Approved'
      leave.currentStage = 'Completed'
    }
  }

  await leave.save()
  return leave.toJSON()
}

module.exports = {
  ensureSeedData,
  listLeaves,
  listProfessors,
  listHods,
  findLeaveById,
  createLeave,
  applyLeaveAction,
}
