const express = require("express");
const Client = require("../models/Client");
const createCRUD = require("../controllers/crudController");

const router = express.Router();

const controller = createCRUD(Client, [
  "name",
  "companyName",
  "websiteUrl",
  "email",
]);

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
