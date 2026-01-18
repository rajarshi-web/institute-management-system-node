const express = require("express");
const router = express.Router();
const auth = require("../middleware/authCheck");
const courseRouter = require("../controller/courseController");

router.post("/createCourse", courseRouter.createCourse);
router.get("/getCourses", courseRouter.getCourses);
router.put("/:id", auth, courseRouter.updateCourse);
router.delete("/:id", auth, courseRouter.deleteCourse);

module.exports = router;