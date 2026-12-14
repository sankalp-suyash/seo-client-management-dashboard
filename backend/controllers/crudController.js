const mongoose = require("mongoose");
const Client = require("../models/Client");
const Keyword = require("../models/Keyword");
const Task = require("../models/Task");

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const createCRUD = (Model, fields, hasClient = false) => {
  const getData = (body) => {
    const data = {};

    fields.forEach((field) => {
      if (Object.hasOwn(body, field)) {
        data[field] = body[field];
      }
    });

    return data;
  };

  const validateClient = async (clientId) => {
    if (!mongoose.isObjectIdOrHexString(clientId)) {
      const error = new Error("Invalid client ID");
      error.status = 400;
      throw error;
    }

    const client = await Client.exists({ _id: clientId });

    if (!client) {
      const error = new Error("Client not found");
      error.status = 404;
      throw error;
    }
  };

  return {
    // GET all records
    getAll: asyncHandler(async (req, res) => {
      let query = Model.find().sort({ createdAt: -1 });

      if (hasClient) {
        query = query.populate("client", "name companyName");
      }

      const records = await query;

      res.status(200).json(records);
    }),

    // GET single record
    getById: asyncHandler(async (req, res) => {
      let query = Model.findById(req.params.id);

      if (hasClient) {
        query = query.populate("client", "name companyName");
      }

      const record = await query;

      if (!record) {
        return res.status(404).json({
          message: "Record not found",
        });
      }

      res.status(200).json(record);
    }),

    // CREATE record
    create: asyncHandler(async (req, res) => {
      const data = getData(req.body || {});

      if (hasClient) {
        await validateClient(data.client);
      }

      const record = await Model.create(data);

      res.status(201).json(record);
    }),

    // UPDATE record
    update: asyncHandler(async (req, res) => {
      const data = getData(req.body || {});

      if (hasClient && Object.hasOwn(data, "client")) {
        await validateClient(data.client);
      }

      const record = await Model.findByIdAndUpdate(
        req.params.id,
        data,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!record) {
        return res.status(404).json({
          message: "Record not found",
        });
      }

      res.status(200).json(record);
    }),

    // DELETE record
    remove: asyncHandler(async (req, res) => {
      const record = await Model.findById(req.params.id);

      if (!record) {
        return res.status(404).json({
          message: "Record not found",
        });
      }

      // Remove associated keywords and tasks
      if (Model.modelName === "Client") {
        await Keyword.deleteMany({ client: record._id });
        await Task.deleteMany({ client: record._id });
      }

      await record.deleteOne();

      res.status(200).json({
        message: "Record deleted successfully",
      });
    }),
  };
};

module.exports = createCRUD;