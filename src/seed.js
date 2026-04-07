require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') })
const mongoose = require('mongoose')
const Student = require('./models/Student')
const Professor = require('./models/Professor')
const Hod = require('./models/Hod')
const Principal = require('./models/Principal')
const Leave = require('./models/Leave')

const students = [
  { name: 'Aarav Krishnan',  email: 'aarav@student.edu',  password: 'student123', registerNumber: 'CSE23041', department: 'Computer Science', year: 'III Year' },
  { name: 'Nisha Varma',     email: 'nisha@student.edu',  password: 'student123', registerNumber: 'ECE22118', department: 'Electronics',      year: 'IV Year'  },
  { name: 'Diya Reddy',      email: 'diya@student.edu',   password: 'student123', registerNumber: 'CIV24007', department: 'Civil',            year: 'II Year'  },
  { name: 'Harish Kumar',    email: 'harish@student.edu', password: 'student123', registerNumber: 'MEC23102', department: 'Mechanical',       year: 'III Year' },
]

const professors = [
  { name: 'Dr. Ramesh Babu',   email: 'ramesh@college.edu',  password: 'prof123', department: 'Computer Science' },
  { name: 'Dr. Priya Nair',    email: 'priya@college.edu',   password: 'prof123', department: 'Electronics'      },
  { name: 'Dr. Suresh Menon',  email: 'suresh@college.edu',  password: 'prof123', department: 'Mechanical'       },
  { name: 'Dr. Kavitha Iyer',  email: 'kavitha@college.edu', password: 'prof123', department: 'Civil'            },
]

const hods = [
  { name: 'Prof. Anand Raj',    email: 'anand.hod@college.edu',   password: 'hod123', department: 'Computer Science' },
  { name: 'Prof. Meena Pillai', email: 'meena.hod@college.edu',   password: 'hod123', department: 'Electronics'      },
  { name: 'Prof. Vijay Sharma', email: 'vijay.hod@college.edu',   password: 'hod123', department: 'Mechanical'       },
  { name: 'Prof. Latha Devi',   email: 'latha.hod@college.edu',   password: 'hod123', department: 'Civil'            },
]

const principals = [
  { name: 'Dr. S. Krishnamurthy', email: 'principal@college.edu', password: 'principal123' },
]

const leaves = [
  {
    id: 'LV-2401', studentName: 'Aarav Krishnan',  registerNumber: 'CSE23041',
    department: 'Computer Science', year: 'III Year', type: 'Medical',
    startDate: '2026-04-08', endDate: '2026-04-10',
    reason: 'Viral fever and doctor-advised rest for three days.',
    submittedAt: new Date('2026-04-06T08:40:00'), status: 'Pending', currentStage: 'Professor',
    assignedProfessor: 'ramesh@college.edu', assignedHod: 'anand.hod@college.edu',
    approvals: { Professor: 'Pending', HOD: 'Pending', Principal: 'Pending' },
  },
  {
    id: 'LV-2402', studentName: 'Nisha Varma', registerNumber: 'ECE22118',
    department: 'Electronics', year: 'IV Year', type: 'On Duty',
    startDate: '2026-04-12', endDate: '2026-04-13',
    reason: 'Representing the college at the state-level embedded systems hackathon.',
    submittedAt: new Date('2026-04-05T14:15:00'), status: 'Pending', currentStage: 'HOD',
    assignedProfessor: 'priya@college.edu', assignedHod: 'meena.hod@college.edu',
    approvals: { Professor: 'Approved', HOD: 'Pending', Principal: 'Pending' },
  },
  {
    id: 'LV-2403', studentName: 'Diya Reddy', registerNumber: 'CIV24007',
    department: 'Civil', year: 'II Year', type: 'Family Event',
    startDate: '2026-04-15', endDate: '2026-04-16',
    reason: 'Attending elder sibling wedding ceremony in hometown.',
    submittedAt: new Date('2026-04-04T10:05:00'), status: 'Approved', currentStage: 'Completed',
    assignedProfessor: 'kavitha@college.edu', assignedHod: 'latha.hod@college.edu',
    approvals: { Professor: 'Approved', HOD: 'Approved', Principal: 'Approved' },
  },
  {
    id: 'LV-2404', studentName: 'Harish Kumar', registerNumber: 'MEC23102',
    department: 'Mechanical', year: 'III Year', type: 'Personal',
    startDate: '2026-04-09', endDate: '2026-04-09',
    reason: 'Need to attend a passport verification appointment.',
    submittedAt: new Date('2026-04-06T09:20:00'), status: 'Rejected', currentStage: 'Professor',
    assignedProfessor: 'suresh@college.edu', assignedHod: 'vijay.hod@college.edu',
    approvals: { Professor: 'Rejected', HOD: 'Pending', Principal: 'Pending' },
  },
]

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('Connected to MongoDB.')

  await Promise.all([
    Student.deleteMany({}),
    Professor.deleteMany({}),
    Hod.deleteMany({}),
    Principal.deleteMany({}),
    Leave.deleteMany({}),
  ])
  console.log('Cleared existing data.')

  await Student.insertMany(students)
  console.log(`Inserted ${students.length} students.`)

  await Professor.insertMany(professors)
  console.log(`Inserted ${professors.length} professors.`)

  await Hod.insertMany(hods)
  console.log(`Inserted ${hods.length} HODs.`)

  await Principal.insertMany(principals)
  console.log(`Inserted ${principals.length} principals.`)

  await Leave.insertMany(leaves)
  console.log(`Inserted ${leaves.length} leave records.`)

  await mongoose.connection.close()
  console.log('Seeding complete.')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
