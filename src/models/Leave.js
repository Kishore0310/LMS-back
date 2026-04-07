const { Schema, model } = require('mongoose')
const {
  APPROVAL_DECISIONS,
  APPROVAL_ORDER,
  LEAVE_STATUSES,
  LEAVE_TYPES,
  DEPARTMENTS,
  YEARS,
  createPendingApprovals,
} = require('../constants/leave')

const leaveSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    studentName: { type: String, required: true, trim: true },
    registerNumber: { type: String, required: true, trim: true, uppercase: true },
    department: { type: String, required: true, enum: DEPARTMENTS },
    year: { type: String, required: true, enum: YEARS },
    type: { type: String, required: true, enum: LEAVE_TYPES },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    reason: { type: String, required: true, trim: true },
    assignedProfessor: { type: String, required: true, trim: true, lowercase: true },
    assignedHod: { type: String, required: true, trim: true, lowercase: true },
    submittedAt: { type: Date, required: true, default: Date.now },
    status: { type: String, required: true, enum: LEAVE_STATUSES, default: 'Pending' },
    currentStage: {
      type: String,
      required: true,
      enum: [...APPROVAL_ORDER, 'Completed'],
      default: APPROVAL_ORDER[0],
    },
    approvals: {
      Professor: { type: String, required: true, enum: APPROVAL_DECISIONS, default: 'Pending' },
      HOD: { type: String, required: true, enum: APPROVAL_DECISIONS, default: 'Pending' },
      Principal: { type: String, required: true, enum: APPROVAL_DECISIONS, default: 'Pending' },
    },
  },
  {
    versionKey: false,
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret._id
        return ret
      },
    },
  },
)

leaveSchema.pre('validate', function setDefaultApprovals(next) {
  if (!this.approvals) {
    this.approvals = createPendingApprovals()
  }

  next()
})

module.exports = model('Leave', leaveSchema)
