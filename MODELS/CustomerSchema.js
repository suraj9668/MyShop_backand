import mongoose from 'mongoose'
const customerSchema = new mongoose.Schema({
    user: {type:mongoose.Schema.Types.ObjectId, ref:'user'},
    addressList :[{type:String}],
    whishList:[{type:mongoose.Schema.Types.ObjectId ,ref:"user"}],
    orderList:[{type:mongoose.Schema.Types.ObjectId ,ref:"user"}],  
})

export default mongoose.models("")