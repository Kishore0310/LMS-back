const { Schema, model } = require('mongoose')

const professorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    department: { type: String, required: true },
  },
  { versionKey: false }
)

module.exports = model('Professor', professorSchema)
