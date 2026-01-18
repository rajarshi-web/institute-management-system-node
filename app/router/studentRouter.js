const express = require("express");
const router = express.Router();
const auth = require("../middleware/authCheck");
const StudentRouter= require("../controller/studentController");

router.post("/", auth, StudentRouter.addStudent);
router.get("/getStudents", auth, StudentRouter.getStudents);
router.get("/:id", auth, StudentRouter.getStudentById);
router.put("/:id", auth, StudentRouter.updateStudent);
router.delete("/:id", auth, StudentRouter.deleteStudent);

module.exports = router;
