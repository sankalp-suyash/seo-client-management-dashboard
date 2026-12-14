const express = require("express");
const Task = require("../models/Task");
const createCRUD = require("../controllers/crudController");

const router = express.Router();

const controller = createCRUD(
  Task,
  ["client", "title", "description", "status"],
  true
);

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;