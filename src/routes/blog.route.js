const express = require('express');

const {
    getAllBlogs,
    createBlogs,
    updateBlogs,
    getSingleBlog,
    deleteBlog
} = require("../controller/blog.controller")

const router = express.Router();


router.get("/", getAllBlogs);

router.post("/", createBlogs);

router.patch("/:id", updateBlogs);
router.get("/:id", getSingleBlog);
router.delete("/:id", deleteBlog);

module.exports = router;