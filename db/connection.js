const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Connected to the Database!')
    } catch(error) {
        console.log('Failed Database Connection!')
    }
}

module.exports = {connectDB}