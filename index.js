const express = require("express");
const app = express();
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

const port = 4000;

// Middleware
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Sample posts
let posts = [
    { id: uuidv4(), username: "JyothiKumar", content: "I'm Learning Backend Development With Node.js" },
    { id: uuidv4(), username: "Akhil Pancheti", content: "I'm Learning Addition In Gear School" },
    { id: uuidv4(), username: "Sujal Pancheti", content: "I'm Learning How to Write a Manga" }
];

// Home route
app.get("/", (req, res) => {
    res.send("Server working fine");
});

// Display all posts
app.get("/posts", (req, res) => {
    res.render("main", { posts });
});


// New post form
app.get("/posts/new", (req, res) => {
    res.render("form");
});

// Create a new post
app.post("/posts", (req, res) => {
    const { username, content } = req.body;
    posts.push({ id: uuidv4(), username, content });
    res.redirect("/posts");
});

// Display single post detail. see i detail
app.get("/posts/:id", (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);
    res.render("posti", { post });
});

// Edit post form
app.get("/posts/:id/edit", (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);
    res.render("edit", { post });
});

// Update post (PATCH)
app.patch("/posts/:id", (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);
    let newContent = req.body.content;
    post.content = newContent;
    res.redirect("/posts");
});

// Delete post
app.delete("/posts/:id", (req, res) => {
    const { id } = req.params;
    posts = posts.filter(p => p.id !== id);
    res.redirect("/posts");
});


// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
