
const express = require("express");
const router = express.Router();

const protectAdmin = require("../middleware/authMiddleware");

const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

// Public: portfolio par projects dikhane ke liye
router.get("/", getProjects);

// Protected: sirf logged-in admin changes kar sakta hai
router.post("/", protectAdmin, createProject);
router.put("/:id", protectAdmin, updateProject);
router.delete("/:id", protectAdmin, deleteProject);

module.exports = router;
