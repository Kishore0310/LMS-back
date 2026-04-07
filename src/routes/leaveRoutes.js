const express = require('express')
const controller = require('../controllers/leaveController')

const router = express.Router()

router.get('/health', controller.getHealth)
router.get('/professors', controller.getProfessors)
router.get('/hods', controller.getHods)
router.get('/leaves', controller.getLeaves)
router.get('/leaves/:id', controller.getLeaveById)
router.post('/leaves', controller.postLeave)
router.post('/leaves/:id/action', controller.postLeaveAction)

module.exports = router
