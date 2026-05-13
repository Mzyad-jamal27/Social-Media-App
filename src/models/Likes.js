const {default : mongoose} = require("mongoose");

const likesSchema = new mongoose.Schema({

    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },

    postId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Post",
        required : true,
    }
}, { timestamps : true });

const Like = mongoose.model("Like", likesSchema);

module.exports = Like;