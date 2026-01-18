const express = require("express");
const router = express.Router();
const auth = require("../middleware/authCheck");
const batchController = require("../controller/batchController");

router.post("/create", auth, batchController.create);
router.get("/getBatches", auth, batchController.getBatches);


router.put("/update/:id", auth, batchController.update);
router.post("/remove", auth, batchController.remove);

module.exports = router;
