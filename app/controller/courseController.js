const Course = require("../model/courseModel");


class CourseController{
async createCourse(req, res){
  try {
     console.log(req.body);
    const course = await Course.create(req.body);
     res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async getCourses(req, res){
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async updateCourse (req, res){
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async deleteCourse(req, res){
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
}


module.exports = new CourseController();