const express = require("express");
const router = express.Router();

const controller = require("./src/controllers/homeControllers");
const Middleware = require("./src/middlwares/middleware");

router.get("/users", Middleware, controller.getAllUsers);
router.post("/users", Middleware, controller.createUser);
router.put("/users/:id", Middleware, controller.updateUser);
router.delete("/users/:id", Middleware, controller.deleteUser);

module.exports = router;   