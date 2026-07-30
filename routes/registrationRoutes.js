const express = require("express");

const router = express.Router();

const {

registerForEvent,
getRegistrations,
cancelRegistration

}=require("../controllers/registrationController");

router.post("/",registerForEvent);

router.get("/",getRegistrations);

router.delete("/:id",cancelRegistration);

module.exports=router;