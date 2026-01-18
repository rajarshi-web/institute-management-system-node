const express = require("express");
const router = express.Router();
const auth = require("../middleware/authCheck");
const reportRouter= require("../controller/reportController");

router.get("/course-enrollments", reportRouter.courseEnrollments);
router.get("batch/:batchId", reportRouter.batchPerformance);
router.get("/student/:studentId", reportRouter.studentPerformance);
router.get("/results/batch/:batchId", reportRouter.resultsByBatch);
router.post ("/student/:studentId/email", auth, reportRouter.emailStudentReport );

module.exports = router;