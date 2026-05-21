const express = require('express');
const router  = express.Router();

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

const validateStudent = require('../middlewares/validateStudent');

// GET    /students        → Fetch all students
router.get('/', getAllStudents);

// GET    /students/:id    → Fetch a single student
router.get('/:id', getStudentById);

// POST   /students        → Add a new student (with validation middleware)
router.post('/', validateStudent, createStudent);

// PUT    /students/:id    → Update student details
router.put('/:id', updateStudent);

// DELETE /students/:id    → Delete a student
router.delete('/:id', deleteStudent);

module.exports = router;