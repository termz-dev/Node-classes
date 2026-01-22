const blogs = [
    {   id: 1, title: "First Blog", post: "This is the first blog post", date: "2024-01-01"},
    {   id: 2, title: "Second Blog", post: "This is the second blog post", date: "2024-02-01"},
    {   id: 3, title: "Third Blog", post: "This is the third blog post", date: "2024-03-01"},
];

function getAllBlogs(req, res) {
    console.log(req.body);
    res.json(blogs);
};

function createBlogs(req, res) {
    console.log(req.body)
    blogs.push({id: blogs.length + 1, ...req.body});
    res.status(201).send("Blog created successfully");
}

function updateBlogs(req, res) {
    const blog = blogs.find(b => b.id === parseInt(req.params.id));
    if(!blog) {
        return res.status(404).send("Blog not found");
    }
    Object.assign(blog, req.body);
    res.status(200).send(`Blog with id ${req.params.id} updated successfully`);
};


function getSingleBlog(req, res) {
    const blog = blogs.find(b => b.id === parseInt(req.params.id));
    if(!blog) {
        return res.status(404).send("Blog not found");
    }
    res.json(blog);
}

function deleteBlog(req, res) {
    const blogIndex = blogs.findIndex(b => b.id === parseInt(req.params.id));
    if(blogIndex === -1) {
        return res.status(404).send("Blog not found");
    }
    blogs.splice(blogIndex, 1);
    res.status(200).send(`Blog with id ${req.params.id} deleted successfully`);
}

//commit


module.exports = {
    getAllBlogs,
    createBlogs,
    updateBlogs,
    getSingleBlog,
    deleteBlog
}