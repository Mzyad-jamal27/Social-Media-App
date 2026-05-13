const Comments = require("../models/comments");

class commentsController {

    removeComment = async (req, res) => {

        const id = req.params.id;

        const comment = await Comments.findById(id);

        if (!comment) {
            return res.status(404).json("Comment not found");
        }

        await Comments.findByIdAndDelete(id);

        res.status(200).json("Comment deleted successfully");
    }

}

module.exports = new commentsController();