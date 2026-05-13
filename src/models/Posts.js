const {default : mongoose} = require("mongoose");

const postsSchema = new mongoose.Schema({
    body : {
        type : String,
    },
    media : {
        type : String, 
    },
    isPublic : {
        type : Boolean,
        default : true, 
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    }

},

{timestamps : true}

);

const Post = mongoose.model("Post" , postsSchema);

module.exports = Post;