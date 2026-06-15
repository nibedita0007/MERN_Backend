const express = require('express')
require('dotenv').config()
const cors = require('cors')
const connectDB = require('./connectDB')
const taskRoutes = require('./Routes/taskRoutes')

const app = express()

app.use(cors())

app.use(express.json());

const PORT = process.env.PORT || 4000

connectDB()

app.use('/api', taskRoutes)

app.listen(PORT, () => {
    console.log(`App is listening on port ${PORT}`)    
})