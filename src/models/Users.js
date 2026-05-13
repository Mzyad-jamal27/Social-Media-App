const {default : mongoose} = require("mongoose");

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true,
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    age : {
        type : Number,
        required : true,
        min : 13,
    },
    bio : {
        type : String,
    }
},

{timestamps : true}

);
const User = mongoose.model("User" , userSchema);

module.exports = User;


