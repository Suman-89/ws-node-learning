const express = require("express");
const studentApiController = require("../controller/studentApiController");

const router = express.Router();


router.post('/createStudent', studentApiController.createStudent);
router.get('/getstudentdata', studentApiController.getStudent);
router.get('/getstudentdata/:id', studentApiController.getSingleData);
router.put('/updatestudentdata/:id', studentApiController.updateStudent);
router.delete('/deletestudentdata/:id', studentApiController.deleteStudent);



module.exports=router;