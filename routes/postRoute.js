const express = require("express");
const router = express.Router();
const {
  createPost,
  getAllPost,
  getDetailPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const auth = require("../middlewares/authMiddleware");

router.post("/create", auth, createPost),
  router.get("/getAll", getAllPost),
  router.get("/getDetail/:id", getDetailPost),
  router.put("/update/:id", auth, updatePost),
  router.delete("/delete/:id", auth, deletePost),
  (module.exports = router);
