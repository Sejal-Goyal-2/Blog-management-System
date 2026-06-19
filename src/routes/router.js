const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const authorise = require("../middleware/authorize");
const authoriseBlog = require("../middleware/authoriseBlog");
const {
  signupUser,
  loginUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const {
  createBlog,
  getAllBlogs,
  getBlogById,
  deleteBlog,
  getMyBlogs,
  updateBlog,
  publishBlog,
} = require("../controllers/blogController");
const upload = require("../middleware/multer");

// Users
router.post("/signup", signupUser);
router.post("/login", loginUser);
router.get("/allUsers", auth, getAllUsers);
router.get("/userProfile/:id", auth, authorise, getUser);
router.put("/updateUserProfile/:id", auth, authorise, updateUser);
router.delete("/deleteUserProfile/:id", auth, authorise, deleteUser);

// Blogs
router.post("/create-blog", auth, upload.single("coverImage"), createBlog);
router.get("/allBlogs", getAllBlogs);
router.get("/get-blog/:id", getBlogById);
router.delete("/delete-blog/:id", auth, authoriseBlog, deleteBlog);
router.get("/getMyBlog", auth, getMyBlogs);
router.put(
  "/update-blog/:id",
  auth,
  authoriseBlog,
  upload.single("coverImage"),
  updateBlog,
);
router.patch("/publish-blog/:id", auth, authoriseBlog, publishBlog);

module.exports = router;
