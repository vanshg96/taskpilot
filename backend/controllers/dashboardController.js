import Task from "../models/Task.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments();

    const completedTasks = await Task.countDocuments({
      status: "done"
    });

    const pendingTasks = await Task.countDocuments({
      status: { $ne: "done" }
    });

    const overdueTasks = await Task.countDocuments({
      deadline: { $lt: new Date() },
      status: { $ne: "done" }
    });

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};