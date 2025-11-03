import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({
    name : {
        type:String,
        required :true
    },
    email:{
        type:String,
        required:true
    },
    password :{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["customer","shopkeeper","admin"],
        defualt:"customer"
    },
     
    profileImage:{
        type:String,

    },
    location:{
        type:String,

    },
    Address: {   // New field for storing address
        street: { type: String  },
        city: { type: String  },
        state: { type: String  },
        zipcode: { type: String  },
        country: { type: String  }
    },
    currentLocation:{
        type:String,

    },
    phone:{
        type:String,
    },
    createAt:{
        type:Date,
        default:Date.now
    }
},)

 const Users= mongoose.model("User",userSchema)

 export default Users;