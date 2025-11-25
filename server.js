const express = require('express')
const {connectDB} = require('./db/connection')
const bookRoutes = require('./routes/bookRoutes')
const morgan = require('morgan')

require('dotenv').config()
connectDB()

const app = express()
const PORT = 4000

app.use(morgan('dev'))

app.get('/', (req,res) => {
    res.send('Welcome to our book app! Make yourself at home')
})

app.use(express.json())
app.use('/books', bookRoutes)

app.listen(PORT, () => {
    console.log(`Server is listening on PORT: ${PORT}`)
})