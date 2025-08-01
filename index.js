const dotenv = require('dotenv')
dotenv.config() // Read the secret map (.env file)
const express = require('express')
const mongoose = require('mongoose');
const cors = require('cors')

const app = express()
const PORT = process.env.PORT

app.use(cors())
// Middleware to parse JSON requests
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const routes = require('./routes/usersRoute')

// Connect to the toy box (MongoDB)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB!'))
  .catch(err => console.log('Connection failed:', err));

app.use('/', routes)

app.listen(PORT, ()=>{
    console.log(`app is listening on PORT ${PORT}`);
    
})