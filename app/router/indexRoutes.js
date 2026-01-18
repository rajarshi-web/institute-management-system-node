const express = require("express");
const router = express.Router();


// ejs router
const ejsAuthRouter=require('./ejsauthRoute')
router.use(ejsAuthRouter)
// admin router
const adminAuthRoute=require('./adminAuth')
router.use('/admin',adminAuthRoute)

//create a api router
const AuthRoute=require('./authRouter')
router.use('/api',AuthRoute)


module.exports = router;