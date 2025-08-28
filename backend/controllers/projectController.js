import Project from "../models/Project.js";

export const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate("members tasks");
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
