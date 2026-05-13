const express = require("express");

const router = express.Router();

const commentsController = require("../controllers/comments.controller");

const asyncHandler = require("../utils/asyncHandler");

const id = require("../middlewares/id");


router.delete("/:id",[id], asyncHandler(commentsController.removeComment)
);


module.exports = router;