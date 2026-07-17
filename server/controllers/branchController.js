import Branch from "../models/Branch.js";

export const getAllBranches = async (req, res) => {
  try {
    const branches = await Branch.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      total: branches.length,
      branches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getBranchById = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);

    if (!branch) {
      return res.status(404).json({
        success: false,
        message: "Branch Not Found",
      });
    }

    res.status(200).json({
      success: true,
      branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createBranch = async (req, res) => {
  try {
    const existingBranch = await Branch.findOne({
      code: req.body.code,
    });

    if (existingBranch) {
      return res.status(400).json({
        success: false,
        message: "Branch Already Exists",
      });
    }

    const branch = await Branch.create(req.body);

    res.status(201).json({
      success: true,
      message: "Branch Created Successfully",
      branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!branch) {
      return res.status(404).json({
        success: false,
        message: "Branch Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Branch Updated Successfully",
      branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);

    if (!branch) {
      return res.status(404).json({
        success: false,
        message: "Branch Not Found",
      });
    }

    await branch.deleteOne();

    res.status(200).json({
      success: true,
      message: "Branch Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};