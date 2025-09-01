const userModel = require("../models/userModel");


exports.newUser = async(req, res)=>{

  try {
    const {fullName, age, isMarried,gender,email,password} = req.body;

    const user = await userModel.create({
      fullName,
      age,
      isMarried,
      gender,
      email,
      password

    });

    return res.status(201).json({
      message: "user added sucessfully",
      data: user
    })
    
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

exports.allUser = async (req, res) =>{
    try {
        const users = await userModel.find();
        returnres.status(200).json({
            message: "get all user available",
            data: users
        })
    } catch (error) {
        res.status(500).json({
            message: "error.message"
        })
    }
}

exports.oneUser = async (req,res)=>{

  try {
    const {id} = req.params
    const users = await userModel.findById(id)
    return res.status(201).json({
      message:"get one user sucessfully",
      data:users  
    })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
  }
}

exports.updateUser = async (req,res)=>{

  try {
    const id = req.params.id;
    
    const{fullName, email, age,gender,isMarried,password}= req.body

    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "user not found"
      })
      
    }

    const data = {
      fullName,
      email:email?.toLowerCase(),
      age,
      isMarried,
      gender,
      password
    }
   
    const updateduser = await userModel.findByIdAndUpdate(id,data,{new:true})

    res.status(200).json({
      message : "user updated",
      data: updateduser
    })
  } catch (error) {
    res.status(500).json({
      message:"error.message"
    })
  }
}

exports.deleteuser = async (req,res)=>{

  try {
    const {id} = req.params;
    const user = await userModel.findById(id);
    if (!user) {
        return res.status(404).json('user not found')
        
    };
     await userModel.findByIdAndDelete(user._id);
     res.status(200).json('user deleted successfully')

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
