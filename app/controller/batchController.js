const User = require('../model/userModel');
const Batch = require('../model/batchModel');
const Enrollment = require('../model/enrolmentModel');
const transporter = require('../config/emailConfig');


class BatchController {

    async create (req, res){
        const batch = await Batch.create(req.body);
        res.json(batch);
    }

    async listByCourse (req, res){
        const batches = await Batch.find({ course: req.params.courseId }).populate('teacher', 'name email');
        const data = await Promise.all(batches.map(async b => {
        const count = await Enrollment.countDocuments({ batch: b._id });
                return { ...b.toObject(), totalStudents: count };
            }));
            res.json(data);
    }

    async getBatches(req, res){
      try {
        const batches = await Batch.find();
        res.json(batches);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    }

    async update (req, res){
            const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, {
                                new: true });
                    res.json(batch);
    }

    async remove (req, res){
                await Batch.findByIdAndDelete(req.params.id);
                res.json({ message: 'Batch deleted' });
    }


}

module.exports = new BatchController();