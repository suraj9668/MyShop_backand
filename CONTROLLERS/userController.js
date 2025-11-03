import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import Users from "../MODELS/UserSchema.js"
import CreateShop from "../MODELS/ProductAndShopSchema.js"
import dotenv from "dotenv"
import mongoose from "mongoose";
dotenv.config()
export const registerUser = async (req, res) => {
    console.log("refffffffffffffffffffffffffff")
  try {
    const {
      name,
      email,
      password,
      currentLocation,
      Address = {},
      phone,
      role,
    } = req.body;
console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",role)
    const { street, city, state, zipcode, country } = req.body.Address || {};
console.log("bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb")

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, Email, Password required" });
    }
console.log("ccccccccccccccccccccccccccccccccccccccccc")

    const existingUser = await Users.findOne({ email });
    console.log("dddddddddddddddddddddddddddddddd")
    console.log(existingUser)
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }
console.log("eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee")

    const hashedPassword = await bcrypt.hash(password, 10);
console.log("fffffffffffffffffffffffffffffffffffffffffffffff")

    const user = await Users.create({
      name,
      email,
      password: hashedPassword,
      currentLocation,
      Address: { street, city, state, zipcode, country },
      phone,
      role,
    });
console.log("ggggggggggggggggggggggggggggggggggggggg")     

    // 🔹 JWT Token generate karo
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.SECRET_KEY,
      { expiresIn: "1d" }
    );
console.log("hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh" ,  token)     

    // 🔹 Cookie set karo
    res.cookie("token", token, {
      httpOnly: true,       // JS se access nahi hoga
      secure: false,        // HTTPS ke liye true kar dena (production me)
      sameSite: "Lax",      // CSRF protection
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });
console.log("iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii")     

    res.status(201).json({
      success: true,
      message: "User created successfully",
      userid: user._id,
      role: user.role,
      token: token
    });
console.log("jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj")     

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await Users.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ Token generate
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.SECRET_KEY,
      { expiresIn: "1d" }
    );

    // ✅ Cookie set
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      maxAge: 24 * 60 * 60 * 1000,
    });
console.log("")
    res.status(200).json({
      success: true,
      message: "Login successful",
      userid: user._id,
      role: user.role,
      token: token 
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};


export const verifyUser = (req, res, next) => {
    console.log("ddddddddddddffffffffffffffffdddddddddddddddddfffffffffffffff")

  const token = req.headers.authorization;
  console.log(token)
  if (!token) return res.status(401).json({ message: "No token found" });

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded; // ab decoded user info use kar sakte ho
    next();
  } catch {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

// Example:

export const dashboard = async (req, res) => {
  try {
    // JWT se id nikalo
    const userId = req.user.id;
    console.log("dddssssssssssssssssssssssssssssssssssssssssffff")

    // Database se user find karo
    const user = await Users.findById(userId).select("-password"); // password hata do for security
    console.log("dddooooooooonnnnnnnnnnnnnnnnnnnnnnnnnnnnnnmmmmmmmmmoooooooffffff")

 console.log(typeof userId)
 console.log(user)
    const shopData = await CreateShop.findOne({owner: new mongoose.Types.ObjectId(String(userId)) })

    console.log("dddoooooooooooooooooooooooooooooooooooooffffff",  shopData)



    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
        console.log("lllllllllllllllllllllllllllllllllllllllllllllllllff",  shopData)

        console.log( shopData )


    res.json({
      success: true,
      message: `Welcome, ${user.name}`,
      userData: user,
      shopData :shopData
    });    console.log("tttttttttttrrrrrrrrrrrrrrrrrrtttttttttttttttttttttttttttf",  shopData)

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};