
const Project = require("../models/Project");

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ projects });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch projects." });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description, image, technologies, githubLink, liveLink } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    const project = await Project.create({
      title: title.trim(),
      description: description.trim(),
      image,
      technologies,
      githubLink,
      liveLink,
    });

    res.status(201).json({
      message: "Project created successfully!",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create project." });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json({ message: "Project updated successfully!", project });
  } catch (error) {
    res.status(400).json({ message: "Failed to update project." });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json({ message: "Project deleted successfully!" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete project." });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};
