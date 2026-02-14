require('dotenv').config()
const express = require("express") 
const connectDb = require('./config/db')
const cors = require('cors')

const app = express()

connectDb()

app.use(express.json()) 
app.use(cors()) 

const port = process.env.PORT || 8000

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})