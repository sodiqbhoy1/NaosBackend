const express = require("express")
const router = express.Router()

const user = require('../controllers/usersController')

router.post('/user/register', user.usersRegister )
router.get('/user/all-users', user.getAllUsers)

module.exports = router