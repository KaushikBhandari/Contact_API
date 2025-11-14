import { Contact } from "../Models/contact.js"

// get All Contacts
export const getAllContact = async (req,res)=>{
    const contacts = await Contact.find()
    if(!contacts) return res.json({message:'Contact not found',contacts})
        else return res.json({message:'Contact fetched successfully',contacts})
}

// get Specific Contacts
export const getContactById =  async (req,res) => {
const id = req.params.id
// const filteredContact = contacts.filter((contact)=> contact.id == id)
// res.json(filteredContact)
// res.json(id)

const contact = await Contact.findById(id)
if(!contact) return res.json({message:'Contact not found',contact})
        else return res.json({message:'Contact fetched successfully',contact})
}

// add new contact
export const addNewContact = async (req,res)=>{
    const {name,email,phone,type} = req.body
    if(name == ' ' || email == ' ' || phone == ' ' || type == ' ')
        return res.status(400).json({message:"All fields are required"})
    // res.json(req.body)
    // console.log(req.body)

    const saveContact = await Contact.create({
        name,
        email,
        phone,
        type,
        user:req.user
    })
    res.json({message:"Contact Added Successfully", saveContact})
}

// update contact
export const updateContact =  async (req,res) => {
const id = req.params.id 
const {name,email,phone,type} = req.body
const updateContact = await Contact.findByIdAndUpdate(id,{
    name,
    email,
    phone,
    type,
    
},
  {new:true} // <- if contact notfound then create new
  )

  if(!updateContact) return res.json({message:'Contact not found'})
        else return res.json({message:'Contact updated successfully',updateContact});

}

// Delete Contact
export const deleteContact =  async (req,res) => {
const id = req.params.id 
// const {name,email,phone,type} = req.body
const deleteContact = await Contact.findByIdAndDelete(id)

  if(!deleteContact) return res.status(404).json({message:'Contact does not exist'})
        else return res.json({message:'Contact deleted successfully'});

}

//get conatct by userid
export const getContactByUserId = async (req,res) =>{
    const id = req.params.id
    const contact = await Contact.find({user:id})

    if(!contact) return res.json({message:"No contacts found"})
        res.json({message:"Contacts Found",contact})
}