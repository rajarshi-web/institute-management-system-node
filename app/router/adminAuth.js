
const express= require('express');
const AdminController = require('../controller/AdminController');
const JobController=require('../controller/JobsController');
const BidController=require('../controller/BidController')
const AuthCheckAdmin = require('../middleware/adminAuthCheck');




const router=express.Router()


router.get('/',AdminController.login)
router.post('/login/create',AdminController.loginCreate)
router.get('/logout',AdminController.adminLogout)
router.get('/dashboard',AuthCheckAdmin,AdminController.dashboard)

// USER list
router.get('/users', AuthCheckAdmin ,AdminController.users)

// CREATE USER FORM
router.get('/users/create', AuthCheckAdmin, AdminController.userCreateForm);

// CREATE USER ACTION
router.post('/users/create', AuthCheckAdmin, AdminController.userCreate);

// EDIT USER FORM
router.get('/users/edit/:id', AuthCheckAdmin, AdminController.userEditForm);

// UPDATE USER ACTION
router.post('/users/update/:id', AuthCheckAdmin, AdminController.userUpdate);

// DELETE USER
router.get('/users/delete/:id', AuthCheckAdmin, AdminController.userDelete);


// jobs list
router.get('/jobs', AuthCheckAdmin ,JobController.index)

// CREATE jobs FORM
router.get('/jobs/create', AuthCheckAdmin, JobController.jobscreateForm);

// CREATE jobs ACTION
router.post('/jobs/create', AuthCheckAdmin, JobController.jobsCreate);

// EDIT jobs FORM
router.get('/jobs/edit/:id', AuthCheckAdmin, JobController.jobsEditForm);

// UPDATE jobs ACTION
router.post('/jobs/update/:id', AuthCheckAdmin, JobController.jobsUpdate);

// DELETE jobs
router.get('/jobs/delete/:id', AuthCheckAdmin, JobController.jobsDelete);

//view bids
router.get('/jobs/view/:id', AuthCheckAdmin, JobController.jobsView);


// bids list
router.get('/bids', AuthCheckAdmin ,BidController.index)

// CREATE bids FORM
router.get('/bids/create', AuthCheckAdmin, BidController.bidscreateForm);

// CREATE bids ACTION
router.post('/bids/create', AuthCheckAdmin, BidController.bidsCreate);

// EDIT bids FORM
router.get('/bids/edit/:id', AuthCheckAdmin, BidController.bidsEditForm);

// UPDATE bids ACTION
router.post('/bids/update/:id', AuthCheckAdmin, BidController.bidsUpdate);

// DELETE bids
router.get('/bids/delete/:id', AuthCheckAdmin, BidController.bidsDelete);

//view bids
router.get('/bids/view/:id', AuthCheckAdmin, BidController.bidsView);





module.exports = router;