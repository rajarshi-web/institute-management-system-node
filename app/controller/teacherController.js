const Teacher = require("../model/userModel");



class TeacherController{

async addTeacher(req, res){
  try {
    const teacher = await Teacher.create(req.body);
    res.status(201).json(teacher);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async getTeachers(req, res){
  try {
    const teachers = await Teacher.find();
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

}

module.exports = new TeacherController();
