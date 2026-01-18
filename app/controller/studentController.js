const Student = require("../model/userModel");

class StudentController {

  async addStudent(req, res) {
    try {
      const student = await Student.create(req.body);
      res.status(201).json(student);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getStudents(req, res) {
    try {
      const students = await Student.find({ role: "student" });
      res.json(students);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getStudentById(req, res) {
    try {
      const student = await Student.findById(req.params.id).populate("batch");
      res.json(student);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async updateStudent(req, res) {
    try {
      const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.json(student);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async deleteStudent(req, res) {
    try {
      await Student.findByIdAndDelete(req.params.id);
      res.json({ message: "Student deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new StudentController();
