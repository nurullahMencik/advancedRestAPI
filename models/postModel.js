const mongoose = require("mongoose");

const PostSchema = mongoose.Schema({
  name: { type: String, required: true},
  description: { type: String, required: true },
  stock: { type: Number, default:0 },
},{timestamps:true});

const Post = mongoose.model("post",PostSchema)

module.exports = Post
