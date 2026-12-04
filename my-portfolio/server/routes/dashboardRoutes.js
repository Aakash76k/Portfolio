
const express = require("express");
const router = express.Router();

const protectAdmin = require("../middleware/authMiddleware");
const Admin = require("../models/Admin");

router.get("/", protectAdmin, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id).select(
      "name email role"
    );

    if (!admin) {
      return res.status(401).json({
        message: "Admin account not found.",
      });
    }

    res.json({
      message: "Protected dashboard accessed successfully!",
      admin: {
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      stats: {
        views: 0,
        projects: 0,
        skills: 0,
        messages: 0,
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error.message);

    res.status(500).json({
      message: "Unable to load dashboard.",
    });
  }
});

module.exports = router;
