const AppError = require('./appError')
const { APPROVAL_DECISIONS, APPROVAL_ORDER, DEPARTMENTS, LEAVE_TYPES, YEARS } = require('../constants/leave')

function validateRequiredString(value, fieldName) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new AppError(`${fieldName} is required.`, 400)
  }

  return value.trim()
}

function validateDateString(value, fieldName) {
  const normalizedValue = validateRequiredString(value, fieldName)
  const date = new Date(normalizedValue)

  if (Number.isNaN(date.getTime())) {
    throw new AppError(`${fieldName} must be a valid date.`, 400)
  }

  return normalizedValue
}

function validateEnum(value, options, fieldName) {
  const normalizedValue = validateRequiredString(value, fieldName)

  if (!options.includes(normalizedValue)) {
    throw new AppError(`${fieldName} must be one of: ${options.join(', ')}.`, 400)
  }

  return normalizedValue
}

function validateLeavePayload(payload) {
  const studentName = validateRequiredString(payload.studentName, 'Student name')
  const registerNumber = validateRequiredString(payload.registerNumber, 'Register number').toUpperCase()
  const department = validateEnum(payload.department, DEPARTMENTS, 'Department')
  const year = validateEnum(payload.year, YEARS, 'Year')
  const type = validateEnum(payload.type, LEAVE_TYPES, 'Leave type')
  const startDate = validateDateString(payload.startDate, 'Start date')
  const endDate = validateDateString(payload.endDate, 'End date')
  const reason = validateRequiredString(payload.reason, 'Reason')
  const assignedProfessor = validateRequiredString(payload.assignedProfessor, 'Professor').toLowerCase()
  const assignedHod = validateRequiredString(payload.assignedHod, 'HOD').toLowerCase()

  if (new Date(endDate) < new Date(startDate)) {
    throw new AppError('End date cannot be before start date.', 400)
  }

  return {
    studentName,
    registerNumber,
    department,
    year,
    type,
    startDate,
    endDate,
    reason,
    assignedProfessor,
    assignedHod,
  }
}

function validateActionPayload(payload) {
  const role = validateEnum(payload.role, APPROVAL_ORDER, 'Role')
  const decision = validateEnum(
    payload.decision,
    APPROVAL_DECISIONS.filter((item) => item !== 'Pending'),
    'Decision',
  )
  const actorEmail = validateRequiredString(payload.actorEmail, 'Actor email').toLowerCase()

  return { role, decision, actorEmail }
}

module.exports = {
  validateLeavePayload,
  validateActionPayload,
}
