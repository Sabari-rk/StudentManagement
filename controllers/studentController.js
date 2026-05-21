const { students, getNextId } = require('../data/studentsData');

// GET /students → Fetch all students
const getAllStudents = (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    data: students,
  });
};

// GET /students/:id → Fetch a single student by ID
const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${id} not found.`,
    });
  }

  res.status(200).json({ success: true, data: student });
};

// POST /students → Add a new student
const createStudent = (req, res) => {
  const { name, age, course } = req.body;

  const newStudent = {
    id: getNextId(),
    name,
    age,
    course,
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: 'Student created successfully.',
    data: newStudent,
  });
};

// PUT /students/:id → Update student details
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${id} not found.`,
    });
  }

  const { name, age, course } = req.body;

  // Only update the fields that were provided
  if (name)   students[index].name   = name;
  if (age)    students[index].age    = age;
  if (course) students[index].course = course;

  res.status(200).json({
    success: true,
    message: 'Student updated successfully.',
    data: students[index],
  });
};

// DELETE /students/:id → Delete a student
const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${id} not found.`,
    });
  }

  const deleted = students.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: 'Student deleted successfully.',
    data: deleted,
  });
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};