import mongoose from 'mongoose'
const productSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  productImage: String,
  category: String,
  price: Number,
  stock: Number,
  discount: Number,
  description: String,
});
const shopSchema = new mongoose.Schema({
  shopName: { type: String, required: true },
  shopLogo: String,
  shopType: String,
  description: String,
  email: String,
  phone: String,
  address: String,
  location: String,
  openingHours: String,
  closingDay: String,
  minOrderValue: Number,
  products: [productSchema],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "Users", required: true }, 
});
const CreateShop = mongoose.model("Shop", shopSchema);

export default CreateShop