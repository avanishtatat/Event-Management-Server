require('dotenv').config()
const express = require("express")
const connectDb = require('./config/db')
const cors = require('cors')

const authRoutes = require('./routes/authRoutes')
const eventRoutes = require('./routes/eventRoutes')
const registrationRoutes = require('./routes/registrationRoutes')

const app = express()

connectDb()

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send("Event Management!!!")
})

app.use('/api/auth', authRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/registration', registrationRoutes)

const port = process.env.PORT || 8000

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
}) 