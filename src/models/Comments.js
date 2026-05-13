const {default : mongoose} = require("mongoose");

const commentsSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },

    postId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Post",
        required : true,
    },

    comment : {
        type : String,
       
    }

}
,{timestamps : true}

);

const Comment = mongoose.model("Comment", commentsSchema);
module.exports = Comment;