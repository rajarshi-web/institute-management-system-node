const express = require("express");
const router = express.Router();

router.use("/auth", require("./authRouter"));
router.use("/courses", require("./courseRouter"));
router.use("/batches", require("./batchRouter"));
router.use("/students", require("./studentRouter"));
router.use("/teachers", require("./teacherRouter"));
router.use("/attendance", require("./attendanceRouter"));
router.use("/exams", require("./examRouter"));
router.use("/reports", require("./reportsRouter"));






module.exports = router;