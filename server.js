require('dotenv').config()
const express = require("express")
const connectDb = require('./config/db')
const cors = require('cors')

const authRoutes = require('./routes/authRoutes')

const app = express()

connectDb()

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send("Event Management!!!")
})

app.use('/api/auth', authRoutes)

const port = process.env.PORT || 8000

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})