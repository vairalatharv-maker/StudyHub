import mongoose from "mongoose";

const semesterSchema = new mongoose.Schema(
  {
    semesterNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 8,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true,
    },

    university: {
      type: String,
      default: "SPPU",
    },

    totalSubjects: {
      type: Number,
      default: 0,
    },

    totalNotes: {
      type: Number,
      default: 0,
    },

    description: {
      type: String,
      default: "",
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

semesterSchema.index(
  {
    semesterNumber: 1,
    branch: 1,
  },
  {
    unique: true,
  }
);

const Semester = mongoose.model(
  "Semester",
  semesterSchema
);

export default Semester;