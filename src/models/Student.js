const { Schema, model } = require('mongoose')

const studentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    registerNumber: { type: String, required: true, unique: true, uppercase: true },
    department: { type: String, required: true },
    year: { type: String, required: true },
  },
  { versionKey: false }
)

module.exports = model('Student', studentSchema)
