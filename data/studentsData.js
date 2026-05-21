// Acts as an in-memory "database" for student records
const students = [
  { id: 1, name: 'Alice Johnson', age: 20, course: 'Computer Science' },
  { id: 2, name: 'Bob Smith',     age: 22, course: 'Mathematics' },
  { id: 3, name: 'Carol White',   age: 21, course: 'Physics' },
];

let nextId = 4;

const getNextId = () => nextId++;

module.exports = { students, getNextId };