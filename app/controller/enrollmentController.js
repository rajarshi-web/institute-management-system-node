const Enrollment = require('../model/enrolmentModel');

class BatchController {
        async enrollStudent (req, res){
                const { student, course, batch } = req.body;
                const exists = await Enrollment.findOne({ student, course });
                if (exists) 
                    return res.status(400).json({ message: 'Already enrolled' });
                const enrollment = await Enrollment.create({ student, course, batch });
                res.json(enrollment);
        }
        async listByStudent (req, res){
                const enrollments = await Enrollment.find({ student:req.params.studentId }).populate('course').populate('batch');
                res.json(enrollments);
        }

}
module.exports = new BatchController();