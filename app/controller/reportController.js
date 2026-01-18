const Enrollment = require('../model/enrolmentModel');
const Attendance = require('../model/attendanceModel');
const Exam = require('../model/examModel');
const Course = require('../model/courseModel');

class ReportController {
async courseEnrollments(req, res){
  const report = await Course.aggregate([
    {
      $lookup: {
        from: "batches",
        localField: "_id",
        foreignField: "course",
        as: "batches"
      }
    },
    {
      $lookup: {
        from: "students",
        localField: "batches._id",
        foreignField: "batch",
        as: "students"
      }
    },
    {
      $project: {
        title: 1,
        totalEnrollments: { $size: "$students" }
      }
    }
  ]);
  res.json(report);
}

async batchPerformance(req, res){
  const attendance = await Attendance.aggregate([
    { $match: { batch: req.params.batchId } },
    {
      $group: {
        _id: "$student",
        present: { $sum: { $cond: ["$status", 1, 0] } },
        total: { $sum: 1 }
      }
    }
  ])

  const exams = await ExamResult.aggregate([
    {
      $lookup: {
        from: "exams",
        localField: "exam",
        foreignField: "_id",
        as: "exam"
      }
    },
    { $unwind: "$exam" },
    { $match: { "exam.batch": req.params.batchId } },
    {
      $group: {
        _id: "$student",
        avgMarks: { $avg: "$marks" }
      }
    }
  ]);

  res.json({ attendance, exams });
};


async studentPerformance (req, res){
        const studentId = req.params.studentId;
        const attendance = await Attendance.find({
                                        $or: [{ present: studentId }, { absent: studentId }]
                                    });
        const present = attendance.filter(a =>
                                            a.present.includes(studentId)).length;
        const exams = await Exam.find({ 'marks.student': studentId });
        const avgMarks = exams.length ? exams.reduce(
                                        (sum, e) => sum + e.marks.find(
                                            m => m.student.toString()=== studentId).score, 0) 
                                            / exams.length : 0;
        res.json({
                    attendancePercentage: attendance.length ? (present / attendance.length)* 100 : 0,
                    averageMarks: avgMarks
                });
        }

async emailStudentReport(req, res){
  const student = await Student.findById(req.params.studentId);

  // Build HTML table (attendance + exams)
  const html = `
    <h3>Performance Report</h3>
    <table border="1" cellpadding="5">
      <tr><th>Metric</th><th>Value</th></tr>
      <tr><td>Attendance %</td><td>${req.body.attendance}%</td></tr>
      <tr><td>Average Marks</td><td>${req.body.avgMarks}</td></tr>
    </table>
  `;

  await transporter.sendMail({
    to: student.email,
    subject: "Student Performance Report",
    html
  });

  res.json({ message: "Report emailed successfully" });
}

}

module.exports = new ReportController();