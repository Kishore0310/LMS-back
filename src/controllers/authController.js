const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/appError')
const Student = require('../models/Student')
const Professor = require('../models/Professor')
const Hod = require('../models/Hod')
const Principal = require('../models/Principal')

const roleModelMap = {
  Student: Student,
  Professor: Professor,
  HOD: Hod,
  Principal: Principal,
}

const postLogin = asyncHandler(async (req, res) => {
  const { email, password, role } = req.body

  if (!email || !password || !role) {
    throw new AppError('email, password and role are required.', 400)
  }

  const Model = roleModelMap[role]
  if (!Model) {
    throw new AppError('Invalid role.', 400)
  }

  const user = await Model.findOne({ email: email.toLowerCase(), password }).lean()
  if (!user) {
    throw new AppError('Invalid credentials.', 401)
  }

  res.json({ name: user.name, email: user.email, role })
})

module.exports = { postLogin }
