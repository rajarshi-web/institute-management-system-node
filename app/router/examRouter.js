const express = require("express");
const router = express.Router();
const auth = require("../middleware/authCheck");
const examRouter= require("../controller/examController");

router.post("/", auth, examRouter.createExam);
router.get("/:examId/marks", examRouter.assignMarks);
router.get("/results/student/:studentId", examRouter.resultsByStudent);
router.get("/results/batch/:batchId", examRouter.resultsByBatch);
router.put ("/:id", auth, examRouter.updateExam);

module.exports = router;