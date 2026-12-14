const express = require("express");
const Keyword = require("../models/Keyword");
const createCRUD = require("../controllers/crudController");

const router = express.Router();

const controller = createCRUD(
  Keyword,
  ["client", "keyword", "ranking"],
  true
);

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;