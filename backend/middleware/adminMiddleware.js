import User from "../models/User.js";

const adminMiddleware = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (user.role !== "admin") {
      return res.status(403).json({ msg: "Only admin allowed" });
    }

    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export default adminMiddleware;