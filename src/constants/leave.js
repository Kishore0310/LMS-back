const APPROVAL_ORDER = ['Professor', 'HOD', 'Principal']
const LEAVE_STATUSES = ['Pending', 'Approved', 'Rejected']
const APPROVAL_DECISIONS = ['Pending', 'Approved', 'Rejected']
const LEAVE_TYPES = ['Medical', 'Personal', 'On Duty', 'Emergency', 'Family Event']
const DEPARTMENTS = ['Computer Science', 'Electronics', 'Mechanical', 'Civil']
const YEARS = ['II Year', 'III Year', 'IV Year']

function createPendingApprovals() {
  return {
    Professor: 'Pending',
    HOD: 'Pending',
    Principal: 'Pending',
  }
}

module.exports = {
  APPROVAL_ORDER,
  LEAVE_STATUSES,
  APPROVAL_DECISIONS,
  LEAVE_TYPES,
  DEPARTMENTS,
  YEARS,
  createPendingApprovals,
}
