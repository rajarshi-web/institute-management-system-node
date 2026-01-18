const express = require("express");
const router = express.Router();
const authRouter = require("../controller/authController");
const auth = require("../middleware/authCheck");

router.post("/register", authRouter.Register);
router.post("/login", authRouter.Login);
router.post("/verifyEmail", authRouter.VerifyEmail);
router.post("/reset-password-link", authRouter.resetPasswordLink);
router.post("/reset-password-link", authRouter.resetPassword);
router.post("/updatePassword",auth, authRouter.updatePassword);
router.get("/me", auth, authRouter.Dashboard);



module.exports = router;



