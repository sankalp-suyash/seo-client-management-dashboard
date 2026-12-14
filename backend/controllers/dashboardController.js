const Client = require("../models/Client");
const Keyword = require("../models/Keyword");
const Task = require("../models/Task");

const getStats = async (req, res, next) => {
  try {
    const [
      totalClients,
      totalKeywords,
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
    ] = await Promise.all([
      Client.countDocuments(),
      Keyword.countDocuments(),
      Task.countDocuments(),
      Task.countDocuments({ status: "Completed" }),
      Task.countDocuments({ status: "Pending" }),
      Task.countDocuments({ status: "In Progress" }),
    ]);

    res.status(200).json({
      totalClients,
      totalKeywords,
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };