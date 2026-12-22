const express = require("express");
const multer = require("multer");
const uploadFile = require("./service/storage.service.js");
const postModel = require("./models/post.model.js");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// To read raw format file for express
const upload = multer({ storage: multer.memoryStorage()})  


app.post("/", upload.single("image") , async (req,res) => {
    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer);
    
    // Posting it on database : 
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message: "Post created successfully",
        post: post
    })
})


app.get("/posts", async (req,res) => {

    const post = await postModel.find();

    return res.status(200).json({
        message: "Posts fetched successfully",
        post : post
    })
})

app.delete("/posts/:id", async(req,res) => {
    const id = req.params.id;

    const post = await postModel.findByIdAndDelete(id);

    if(!post) {
        return res.status(404).json({
            message: "Posts not found"
        })
    }

    return res.status(200).json({
        message: "Post deleted successfully",
        post: post
    })
})

module.exports = app;

