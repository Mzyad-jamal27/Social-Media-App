const express = require("express");

const router = express.Router();

const usersController = require("../controllers/users.controller");

const asyncHandler = require("../utils/asyncHandler");

const id = require("../middlewares/id");



router.post("/", asyncHandler(usersController.createUser)
);


router.get( "/:id",[id], asyncHandler(usersController.getUserById)
);


router.put("/:id",[id],asyncHandler(usersController.updateUser)
);


router.delete("/:id",[id],asyncHandler(usersController.removeUser)
);


module.exports = router;