require('dotenv').config()
const {connect} = require('mongoose')  

const dbUser = process.env.DB_USER
const dbPassword = process.env.DB_PASSWORD
const dbHost = process.env.DB_HOST
const dbName = process.env.DB_NAME

const connectDb = async () => {
  try{

    const uri = `mongodb+srv://${encodeURIComponent(dbUser)}:${encodeURIComponent(dbPassword)}@${dbHost}/${dbName}?appName=Cluster0`
    const conn = await connect(uri)
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  }catch(error){
    console.error('DB error: ',error)
    process.exit(1)
  }
}

module.exports = connectDb


