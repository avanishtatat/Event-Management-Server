require('dotenv').config()
const jwt = require('jsonwebtoken') 
const User = require('../models/user-model')

const protect = async (req,res,next) => {
  const authHeader = req.headers.authorization  

  if (!authHeader || !authHeader.startsWith('Bearer ')){
    return res.status(401).json({success: false, message: 'Not Authorized'})
  }

  try{
    const token = authHeader.split(" ")[1] 
    const decoded = jwt.verify(token, process.env.JWT_SECRET) 
    req.user = await User.findById(decoded.userId).select('-password') 
    next()
  }catch(error){
    console.error('Token Error: ', error) 
    return res.status(401).json({success: false, message: 'Token failed'})
  }

}

module.exports = protect