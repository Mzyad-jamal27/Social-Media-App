const express = require("express");

const router = express.Router();

const postsController = require("../controllers/posts.controller");

const asyncHandler = require("../utils/asyncHandler");

const id = require("../middlewares/id");


// POSTS
router.post("/",asyncHandler(postsController.createPost)
);

router.get("/:id",[id],asyncHandler(postsController.getPostById)
);

router.put("/:id",[id],asyncHandler(postsController.updatePost)
);

router.delete("/:id",[id], asyncHandler(postsController.removePost)
);


// USER POSTS
router.get("/user/:id",[id],asyncHandler(postsController.getUserPosts)
);


// COMMENTS
router.post("/:postId/comments",asyncHandler(postsController.addComment)
);

router.get("/:postId/comments", asyncHandler(postsController.getComments)
);


// LIKES
router.post("/:postId/like",asyncHandler(postsController.likePost)
);

router.delete("/:postId/like",asyncHandler(postsController.unlikePost)
);

router.get("/:postId/likes", asyncHandler(postsController.getLikes)
);


module.exports = router;