import { promises } from "dns";
import 'dotenv/config'
const mongoose = require('mongoose');
require('dotenv').config()

export const connect=async():Promise<void> => {
    try {
       await mongoose.connect(process.env.MONGO_URL);
       console.log("Connect Succes");
        
    } catch (error) {
        console.log("Connect Error");
    }
}