import mongoose  from "mongoose";
import slug from"mongoose-slug-updater";
import * as  generate from"../helpers/generate";
mongoose.plugin(slug);
const accountSchema = new mongoose.Schema({    
    fullname:String,
    email:String,
    password:String,
    token:{
        type:String,
        default:generate.generateRandomString(20)
    },
    phone:String,
    avatar:String,
    // role_id:String,
    status:String,
    deleted:{
        type:Boolean,
        default:false
    },
    deletedAt:Date
        },{
            timestamps:true
        });
const Account = mongoose.model("Account", accountSchema,"accounts");

export default Account; 