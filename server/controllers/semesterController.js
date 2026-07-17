import Semester from "../models/Semester.js";

export const getAllSemesters = async (req, res) => {
  try {
    const semesters = await Semester.find()
      .populate("branch", "name code")
      .sort({ semesterNumber: 1 });

    res.status(200).json({
      success: true,
      total: semesters.length,
      semesters,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSemesterById = async (req, res) => {
  try {
    const semester = await Semester.findById(req.params.id)
      .populate("branch", "name code");

    if (!semester) {
      return res.status(404).json({
        success: false,
        message: "Semester Not Found",
      });
    }

    res.status(200).json({
      success: true,
      semester,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createSemester = async (req, res) => {
  try {
    const semester = await Semester.create(req.body);

    res.status(201).json({
      success: true,
      message: "Semester Created Successfully",
      semester,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateSemester = async (req, res) => {
  try {
    const semester = await Semester.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!semester) {
      return res.status(404).json({
        success: false,
        message: "Semester Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Semester Updated Successfully",
      semester,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteSemester = async (req, res) => {
  try {
    const semester = await Semester.findById(req.params.id);

    if (!semester) {
      return res.status(404).json({
        success: false,
        message: "Semester Not Found",
      });
    }

    await semester.deleteOne();

    res.status(200).json({
      success: true,
      message: "Semester Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};