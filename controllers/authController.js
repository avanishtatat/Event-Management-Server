require('dotenv').config()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const User = require('../models/user-model')

const signup = async (req, res) => {
  const { name, email, password } = req.body
  try {
    const user = await User.findOne({ email })

    // Check if user already exists 
    if (user) {
      return res.status(400).json({ success: false, message: "User already exists" }) 
    }

    // Hash password 
    const hashedPassword = await bcrypt.hash(password, 10)

    // Insert User 
    await User.insertOne({ name, email, password: hashedPassword })
    return res.status(201).json({ success: true, message: 'User successfully created' })

  } catch (error) {
    console.error('Signup Error: ', error)
    return res.status(500).json({ success: false, message: 'Server Error' })
  }

}

const login = async (req, res) => {
  const { email, password } = req.body

  try {
    // Validate Email
    const user = await User.findOne({ email })
    
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid Credentials' })
    }

    // Match Password 
    const hashedPassword = user.password
    const isMatch = await bcrypt.compare(password, hashedPassword)

    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid Credentials' })
    }

    // Generate token 
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' })

    // Removed password 
    const userData = await User.findById(user._id).select('-password')
    return res.status(200).json({ success: true, message: 'Login Successful', token, user: userData})

  } catch (error) {
    console.error("Login Error: ", error)
    return res.status(500).json({ success: false, message: 'Server Error' })
  }



}

module.exports = { signup, login }
