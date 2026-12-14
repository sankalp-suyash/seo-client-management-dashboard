const mongoose = require("mongoose");

const keywordSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: [true, "Client is required"],
    },
    keyword: {
      type: String,
      required: [true, "Keyword is required"],
      trim: true,
    },
    ranking: {
      type: Number,
      default: null,
      min: [1, "Ranking must be at least 1"],
      validate: {
        validator: (value) => value === null || Number.isInteger(value),
        message: "Ranking must be a whole number",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Keyword", keywordSchema);