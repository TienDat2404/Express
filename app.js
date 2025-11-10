const express = require('express');
const app = express();
const studentsRouter = require('./routes/students');

app.use(express.json());

app.use('/api/students', studentsRouter);

const port = 5000;
app.listen(port, () => {
  const now = new Date();
  console.log(`Server is running on port ${port} at ${now.toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' })}`);
});