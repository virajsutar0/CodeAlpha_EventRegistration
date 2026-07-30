const Registration = require("../models/Registration");

// Register for Event
const registerForEvent = async (req, res) => {

    try {

        const { user, event } = req.body;

        const existingRegistration = await Registration.findOne({
            user,
            event
        });

        if(existingRegistration){
            return res.status(400).json({
                success:false,
                message:"Already Registered"
            });
        }

        const registration = await Registration.create({
            user,
            event
        });

        res.status(201).json({
            success:true,
            registration
        });

    } catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};


// View Registrations
const getRegistrations = async(req,res)=>{

    try{

        const registrations = await Registration.find()
        .populate("user","name email")
        .populate("event","title location date");

        res.json({
            success:true,
            registrations
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};


// Delete Registration
const cancelRegistration = async(req,res)=>{

    try{

        await Registration.findByIdAndDelete(req.params.id);

        res.json({
            success:true,
            message:"Registration Cancelled"
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};

module.exports={
    registerForEvent,
    getRegistrations,
    cancelRegistration
};