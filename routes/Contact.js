import express from 'express'
import { getAllContact, getContactById, updateContact, addNewContact, deleteContact } from "../Controllers/Contact.js"
import { Authenticate } from '../Middlewares/Auth.js'
import { getContactByUserId } from '../Controllers/Contact.js'

const router = express.Router()

// Get all contacts
router.get('/', getAllContact)


// get specific contact
router.get('/:id', getContactById)


// add new contact
router.post('/add',Authenticate, addNewContact)

//update contact
router.put('/:id',Authenticate, updateContact)

//delete contact
router.delete('/:id',Authenticate, deleteContact)

//Contact by userId
router.get('/userid/:id', getContactByUserId)

export default router