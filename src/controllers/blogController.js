const BlogModel = require("../models/blogModel");
const { isValid } = require("../utils/validator");
const mongoose = require("mongoose");

// Create Blog
const createBlog = async (req, res) => {
  try {
    let blogData = req.body;

    if(Object.keys(blogData).length === 0){
      res.status(400).json({msg:"Bad Request ! No Data Provided"})
    }

    let {title, content, category,coverImage, tags} = blogData;

    // Title validation
    if(!isValid(title)){
      res.status(404).json({msg:"Title is required"})
    }

    // content validation
    if(!isValid(content)){
      res.status(404).json({msg:"Content is required"})
    }

    // category validation
    if(!isValid(category)){
      res.status(404).json({msg:"Category is required"})
    }

    // coverImage validation
    if(req.file){
      coverImage = req.file.fileName;
    }

    // Author validation

    blogData.author = req.userId;

    // Tags validation
    if(tags){
      if(Array.isArray(tags)){
        tags = tags;
      }else{
        tags = tags.split(",");
      }
    }

    let blogs = await blogModel.create(blogData);
    res.status(201).json({msg:"Blog Created Successfully", blogs})

  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get All Published Blogs
const getAllBlogs = async (req, res) => {
  try {
    let blogs = await BlogModel.find({ isPublished: true });
    if (blogs.length === 0) {
      return res.status(404).json({ msg: "No Blogs Found" });
    }

    return res.status(200).json({ blogs });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get Blog By Id
const getBlogById = async (req, res) => {
  try {
    let blogId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    let blog = await BlogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({ msg: "Blog Not Found" });
    }

    return res.status(200).json({ blog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Update Blog
const updateBlog = async (req, res) => {
  try {
    let blogId = req.params.id;
    let blogData = req.body;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    if (Object.keys(blogData).length === 0) {
      return res.status(400).json({ msg: "Bad Request ! No Data Provided" });
    }

    let { title, content, coverImage, category, tags } = blogData;

    if (title !== undefined) {
      if (!isValid(title)) {
        return res.status(400).json({ msg: "Blog Title is Required" });
      }
    }

    if (content !== undefined) {
      if (!isValid(content)) {
        return res.status(400).json({ msg: "Blog Content is Required" });
      }
    }

    if (category !== undefined) {
      if (!isValid(category)) {
        return res.status(400).json({ msg: "Blog Category is Required" });
      }
    }

    if (tags) {
      if (Array.isArray(tags)) {
        tags = tags;
      } else {
        tags = tags.split(",");
      }
    }

    if (req.file) {
      coverImage = req.file.fileName;
    }

    let updatedBlog = await BlogModel.findByIdAndUpdate(blogId, blogData, {
      new: true,
    });

    if (!updatedBlog) {
      return res.status(404).json({ msg: "Blog Not Found..." });
    }

    return res
      .status(200)
      .json({ msg: "Blog Updated Successfully", updatedBlog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Delete Blog
const deleteBlog = async (req, res) => {
  try {
    let blogId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    let deletedBlog = await BlogModel.findByIdAndDelete(blogId);

    return res.status(200).json({ msg: "Blog Deleted Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Publish Blog
const publishBlog = async (req, res) => {
  try {
    let blogId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    let blog = await BlogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({ msg: "Blog Not Found" });
    }

    if (blog.isPublished === true) {
      return res.status(400).json({ msg: "Blog Already Published" });
    }

    blog.isPublished = true;
    await blog.save();

    return res
      .status(200)
      .json({ msg: "Blog Published Successfully", publishedBlog: blog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get My Blogs
const getMyBlogs = async (req, res) => {
  try {
    let userId = req.userId;

    let blogs = await BlogModel.find({ author: userId });
    if (blogs.length === 0) {
      return res.status(404).json({ msg: "No Blogs Found for this user." });
    }

    return res.status(200).json({ blogs });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  publishBlog,
  getMyBlogs,
};
