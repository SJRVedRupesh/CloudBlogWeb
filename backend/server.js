const express = require('express')
const cors = require('cors')
require('dotenv').config()

const sequelize = require('./src/config/database')
require('./src/models')

const authRoutes = require('./src/routes/authRoutes')
const blogRoutes = require('./src/routes/blogRoutes')

const app = express()

app.use(cors({
  origin: [
    "http://blogwebapp-frontend-rupesh.s3-website.ap-south-1.amazonaws.com",
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000"
  ],
  credentials: true
}));
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/blogs', blogRoutes)

app.get('/', (req, res) => {
  res.json({
    message: 'Backend Running Successfully'
  })
})

const PORT = process.env.PORT || 5000

sequelize.sync()
  .then(() => {

    console.log('Database Connected')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })

  })
  .catch((error) => {
    console.log(error)
  })