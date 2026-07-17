import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    branch: {
      type: String,
      required: true,
    },

    semester: {
      type: Number,
      required: true,
    },

    subject: {
      type: String,
      required: true,
    },

    university: {
      type: String,
      default: "SPPU",
    },

    noteType: {
      type: String,
      enum: [
        "Notes",
        "PYQ",
        "Assignment",
        "Practical",
        "Lab Manual",
      ],
      default: "Notes",
    },

    pdfUrl: {
      type: String,
      required: true,
    },

    thumbnail: {
      type: String,
      default: "",
    },

    pages: {
      type: Number,
      default: 0,
    },

    fileSize: {
      type: String,
      default: "",
    },

    language: {
      type: String,
      default: "English",
    },

    price: {
      type: Number,
      required: true,
      default: 0,
    },

    isPremium: {
      type: Boolean,
      default: true,
    },

    downloads: {
      type: Number,
      default: 0,
    },

    views: {
      type: Number,
      default: 0,
    },

    rating: {
      type: Number,
      default: 5,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Note = mongoose.model("Note", noteSchema);

export default Note;