require ("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");
const mongoose = require("mongoose");

const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.get("/api/v1/health" , (req , res ) => {
    res.status(200).json("Server is Healthy");
});

app.use("/api/v1/users", require("./routes/users.route"));
app.use("/api/v1/posts", require("./routes/posts.route"));
app.use("/api/v1/comments", require("./routes/comments.route"));



app.use(notFound);
app.use(errorHandler);

mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT , () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });
})
.catch((err) => {
    console.error("Failed to connect to MongoDB", err); 
    }) 