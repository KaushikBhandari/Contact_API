import express from "express"
import mongoose from 'mongoose'
import contactRouter from './routes/Contact.js'
import jwt from 'jsonwebtoken'
import {config} from 'dotenv'
import cors from 'cors'
// Cross-Origin Resource Sharing

import userRouter from "./routes/User.js"

const app = express()

config({path:'.env'})

app.use(express.json())

app.use(cors({
    origin:true,
    methods:['POST','GET','PUT','DELETE'],
    credentials:true
}))

mongoose.connect(process.env.MongoUrl,{
    dbName:'Nodejs_Express'
}).then(()=>console.log('MongoDB Connected')).catch((error)=>console.log(error))

// const contacts = [
//     {id:1,name:'Superman',email:'superman@gmail.com',phone:'1234567890'},
//     {id:2,name:'Ironman',email:'ironman@gmail.com',phone:'4589621375'},
//     {id:3,name:'Batman',email:'batman@gmail.com',phone:'0325478961'},
//     {id:4,name:'Omniman',email:'omniman@gmail.com',phone:'1236543214'},
//     {id:5,name:'Pacman',email:'pacman@gmail.com',phone:'7892516890'}
// ]


// Contact methods route
app.use('/api/contacts',contactRouter)

// user Register and Login router
app.use('/api/user',userRouter) 


const port = 2000
app.listen(port,()=> console.log(`Server Running on ${port}`))