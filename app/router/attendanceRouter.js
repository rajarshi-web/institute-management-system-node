const express = require("express");
const router = express.Router();
const auth = require("../middleware/authCheck");
const attendanceRouter = require("../controller/attendanceController");

router.post("/", auth, attendanceRouter.markAttendance);
router.get("/", attendanceRouter.viewByStudent);
router.post("/viewByBatch",auth, attendanceRouter.viewByBatch);

module.exports = router;
