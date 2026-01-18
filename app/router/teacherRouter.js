const express = require("express");
const router = express.Router();
const auth = require("../middleware/authCheck");
const TeacherRouter = require("../controller/TeacherController");

router.post("/", auth, TeacherRouter.addTeacher);
router.get("/", auth, TeacherRouter.getTeachers);

module.exports = router;
