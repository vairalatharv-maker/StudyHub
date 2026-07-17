import User from "../models/User.js";
import Note from "../models/Note.js";
import Branch from "../models/Branch.js";
import Subject from "../models/Subject.js";
import Semester from "../models/Semester.js";
import Payment from "../models/Payment.js";

export const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalNotes = await Note.countDocuments();
    const totalBranches = await Branch.countDocuments();
    const totalSubjects = await Subject.countDocuments();
    const totalSemesters = await Semester.countDocuments();

    const totalRevenue = await Payment.aggregate([
      {
        $match: {
          status: "Success",
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$amount",
          },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        totalNotes,
        totalBranches,
        totalSubjects,
        totalSemesters,
        totalRevenue:
          totalRevenue.length > 0
            ? totalRevenue[0].total
            : 0,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      total: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find()
      .populate("uploadedBy", "fullName")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      total: notes.length,
      notes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(
      req.params.id
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note Not Found",
      });
    }

    await note.deleteOne();

    res.status(200).json({
      success: true,
      message: "Note Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "fullName email")
      .populate("note", "title price")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      total: payments.length,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};