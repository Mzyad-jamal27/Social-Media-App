const Posts = require("../models/posts");
const Comments = require("../models/comments");
const Likes = require("../models/likes");

class postsController {

    createPost = async (req, res) => {

        const { body, media, isPublic, userId } = req.body;

        const post = await Posts.create({
            body,
            media,
            isPublic,
            userId
        });

        res.status(201).json(post);
    }


    
    getPostById = async (req, res) => {

        const id = req.params.id;

        const post = await Posts.findById(id);

        if (!post) {
            return res.status(404).json("Post not found");
        }

        res.status(200).json(post);
    }


    
    updatePost = async (req, res) => {

        const id = req.params.id;

        const post = await Posts.findById(id);

        if (!post) {
            return res.status(404).json("Post not found");
        }

        const { body, media, isPublic } = req.body;

        post.body = body || post.body;
        post.media = media || post.media;
        post.isPublic = isPublic ?? post.isPublic;

        await post.save();

        res.status(200).json(post);
    }


    
    removePost = async (req, res) => {

        const id = req.params.id;

        const post = await Posts.findById(id);

        if (!post) {
            return res.status(404).json("Post not found");
        }

        await Posts.findByIdAndDelete(id);

        res.status(200).json("Post deleted successfully");
    }


    
    getUserPosts = async (req, res) => {

        const userId = req.params.id;

        const posts = await Posts.find({
            userId,
            isPublic: true
        });

        res.status(200).json(posts);
    }


    
    addComment = async (req, res) => {

        const { userId, comment } = req.body;

        const postId = req.params.postId;

        const newComment = await Comments.create({
            userId,
            postId,
            comment
        });

        res.status(201).json(newComment);
    }


    
    getComments = async (req, res) => {

        const postId = req.params.postId;

        const comments = await Comments.find({ postId })
        .populate("userId", "username");

        res.status(200).json(comments);
    }


    
    likePost = async (req, res) => {

        const { userId } = req.body;

        const postId = req.params.postId;

        const like = await Likes.findOne({
            userId,
            postId
        });

        if (like) {
            return res.status(400).json("Post already liked");
        }

        const newLike = await Likes.create({
            userId,
            postId
        });

        res.status(201).json(newLike);
    }


    
    unlikePost = async (req, res) => {

        const { userId } = req.body;

        const postId = req.params.postId;

        await Likes.findOneAndDelete({
            userId,
            postId
        });

        res.status(200).json("Like removed");
    }


    
    getLikes = async (req, res) => {

        const postId = req.params.postId;

        const likes = await Likes.find({ postId })
        .populate("userId", "username");

        res.status(200).json({
            totalLikes: likes.length,
            likes
        });
    }

}

module.exports = new postsController();