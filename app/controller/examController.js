const Exam = require('../model/examModel');


class ExamController {
async createExam(req, res){
        const exam = await Exam.create(req.body);
        res.json(exam);
}
async assignMarks(req, res){
    const { marks } = req.body; // [{student, score}]
    const exam = await Exam.findByIdAndUpdate(
                req.params.examId,
                { marks },
                { new: true }
            );
    res.json(exam);
}
async resultsByStudent(req, res){
        const exams = await Exam.find({ 'marks.student': req.params.studentId });
const result = exams.map(e => ({
                exam: e.name,
                score: e.marks.find(m => m.student.toString() ===
                req.params.studentId).score,
                total: e.totalMarks
                }));
                res.json(result);
}

async resultsByBatch(req, res){
        const exams = await Exam.find({ batch: req.params.batchId });
        res.json(exams);
}

async createExam(req, res){
  try {
    const exam = await Exam.create(req.body);
    res.status(201).json(exam);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async assignMarks (req, res){
  try {
    const result = await ExamResult.create({
      exam: req.params.examId,
      student: req.body.student,
      marks: req.body.marks
    });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async updateExam(req, res){
  const exam = await Exam.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(exam);
}

}

module.exports = new ExamController();