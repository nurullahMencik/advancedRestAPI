const Post = require("../models/postModel");

const createPost = async (req, res) => {
  try {
    const { name, description, stock } = req.body;
    const newPost = await Post.create({
      name,
      description,
      stock,
    });
    return res.status(200).json({ status: "OK", newPost });
  } catch (error) {
    return res.status(400).json({ message: "post oluşturma hatası : ", error });
  }
};

const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find();
    return res.status(200).json({ status: "OK", posts });
  } catch (error) {
    return res.status(400).json({ message: "post getirme hatası : ", error });
  }
};

const getDetailPost = async (req, res) => {
  try {
    const { id } = req.params;
    const detailPost = await Post.findById(id); // veya Post.findOne({_id:id})
    return res.status(200).json({ status: "OK", detailPost });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "post detay getirme hatası : ", error });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, stock } = req.body;
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { name, description, stock },
      { new: true }
    );
    return res.status(200).json({ status: "OK", updatedPost });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "post guncelleme hatası : ", error });
  }
};

const deletePost = async (req, res) => {
  const { id } = req.params;
  try {
    await Post.findByIdAndDelete(id); // veya Post.findOne({_id:id})
    return res.status(200).json({ status: "OK" });
  } catch (error) {
    return res.status(400).json({ message: "post silme hatası : ", error });
  }
};

module.exports = {
  deletePost,
  getAllPost,
  getDetailPost,
  updatePost,
  createPost,
};
