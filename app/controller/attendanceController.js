const Attendance = require('../model/attendanceModel');
const Enrollment = require('../model/enrolmentModel');


class AttendanceController {
        async markAttendance(req, res){
                const { batch, date, present, absent } = req.body;
                const record = await Attendance.create({
                                        batch,
                                        date,
                                        present,
                                        absent
                                    });
                res.json(record);
        }
        async viewByStudent(req, res){
                const records = await Attendance.find({
                                    $or: [
                                            { present: req.params.studentId },
                                            { absent: req.params.studentId }
                                        ]
                                    }).populate('batch');
                const total = records.length;
                const presentCount = records.filter(r =>
                                        r.present.includes(req.params.studentId)).length;
                        res.json({ total, present: presentCount, percentage: total ?
                                                (presentCount / total) * 100 : 0 });
        }
        async viewByBatch(req, res){
                const records = await Attendance.find({ batch: req.params.batchId });
                const map = {};
                records.forEach(r => {
                                r.present.forEach(s => map[s] = (map[s] || 0) + 1);
                                });
                res.json(map);
            }
}

module.exports = new AttendanceController();