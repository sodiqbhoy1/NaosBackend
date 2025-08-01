const mongoose = require('mongoose')


// create a schema for the users

const usersSchema = new mongoose.Schema({
    fullname:{ type: String},
    email:{ type: String},
    phone:{ type: String},
    address:{ type: String},
    gender:{type:String}
})

const users = mongoose.model('Users', usersSchema)
module.exports = users