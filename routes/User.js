import express from 'express'
import { login,register } from '../Controllers/User.js'

const router = express.Router()

// user Register
router.post('/register',register) 


//User LogIn
router.post('/login',login)

export default router