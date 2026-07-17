import mongoose from "mongoose";

const branchSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    shortName: {
      type: String,
      default: "",
    },

    university: {
      type: String,
      default: "SPPU",
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    totalSemesters: {
      type: Number,
      default: 8,
    },

    totalSubjects: {
      type: Number,
      default: 0,
    },

    totalNotes: {
      type: Number,
      default: 0,
    },

    icon: {
      type: String,
      default: "",
    },

    color: {
      type: String,
      default: "#2563eb",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Branch = mongoose.model("Branch", branchSchema);

export default Branch;