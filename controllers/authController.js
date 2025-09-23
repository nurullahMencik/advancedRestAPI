const User = require("../models/authModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Veri Alınamadı(username,email,password)" });
    }
    const user = await User.findOne({ email: email });

    if (user) {
      return res.status(200).json({ message: "Email kullanılıyor" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = await User.create({
      username: username,
      email: email,
      password: hashedPassword,
    });
    
    const token = jwt.sign({id:newUser._id},process.env.SECRET_TOKEN,{expiresIn:"1h"})

    return res
      .status(201)
      .json({ status: "OK", newUser,token });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "User Oluşturma Hatası !!! : ", error });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: "kullanıcı kayıtlı değil" });
    }
    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      return res.status(400).json({ message: "Parola yanlış" });
    }

    const token = jwt.sign({id:user._id},process.env.SECRET_TOKEN,{expiresIn:"1h"})

    return res.status(200).json({ status:"OK", user,token });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "User Oluşturma Hatası !!! : ", error });
  }
};

module.exports = { registerUser, loginUser };


