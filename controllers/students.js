let students = [
  { id: 1, name: 'Nguyen Van A', age: 20 },
  { id: 2, name: 'Tran Thi B', age: 21 }
];

const getAllStudents = (req, res) => {
  res.status(200).json({ success: true, data: students });
};

const getStudent = (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).json({ success: false, message: `No student with id ${req.params.id}` });
  }
  res.status(200).json({ success: true, data: student });
};

const createStudent = (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) {
    return res.status(400).json({ success: false, message: 'Please provide name and age' });
  }
  const newStudent = { id: students.length + 1, name, age };
  students.push(newStudent);
  res.status(201).json({ success: true, data: newStudent });
};

const updateStudent = (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).json({ success: false, message: `No student with id ${req.params.id}` });
  }
  const { name, age } = req.body;
  if (name) student.name = name;
  if (age) student.age = age;
  res.status(200).json({ success: true, data: student });
};

const deleteStudent = (req, res) => {
  const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
  if (studentIndex === -1) {
    return res.status(404).json({ success: false, message: `No student with id ${req.params.id}` });
  }
  students.splice(studentIndex, 1);
  res.status(200).json({ success: true, message: 'Student deleted' });
};

module.exports = { getAllStudents, getStudent, createStudent, updateStudent, deleteStudent };