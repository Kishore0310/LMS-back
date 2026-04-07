const asyncHandler = require('../utils/asyncHandler')
const { validateActionPayload, validateLeavePayload } = require('../utils/leaveValidation')
const leaveService = require('../services/leaveService')

const getHealth = asyncHandler(async (_req, res) => {
  res.json({
    status: 'ok',
    service: 'student-leave-backend',
    timestamp: new Date().toISOString(),
  })
})

const getLeaves = asyncHandler(async (req, res) => {
  const { role, email } = req.query
  let query = {}
  if (role === 'Professor' && email) query = { assignedProfessor: email.toLowerCase() }
  else if (role === 'HOD' && email) query = { assignedHod: email.toLowerCase() }
  const leaves = await leaveService.listLeaves(query)
  res.json(leaves)
})

const getProfessors = asyncHandler(async (_req, res) => {
  res.json(await leaveService.listProfessors())
})

const getHods = asyncHandler(async (_req, res) => {
  res.json(await leaveService.listHods())
})

const getLeaveById = asyncHandler(async (req, res) => {
  const leave = await leaveService.findLeaveById(req.params.id)
  res.json(leave)
})

const postLeave = asyncHandler(async (req, res) => {
  const payload = validateLeavePayload(req.body)
  const leave = await leaveService.createLeave(payload)
  res.status(201).json(leave)
})

const postLeaveAction = asyncHandler(async (req, res) => {
  const { role, decision, actorEmail } = validateActionPayload(req.body)
  const leave = await leaveService.applyLeaveAction(req.params.id, role, decision, actorEmail)
  res.json(leave)
})

module.exports = {
  getHealth,
  getLeaves,
  getProfessors,
  getHods,
  getLeaveById,
  postLeave,
  postLeaveAction,
}
