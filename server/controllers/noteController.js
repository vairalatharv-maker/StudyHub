import Note from "../models/Note.js";

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find()
      .populate("uploadedBy", "fullName")
      .sort({ createdAt: -1 });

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

export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id).populate(
      "uploadedBy",
      "fullName email"
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note Not Found",
      });
    }

    note.views += 1;
    await note.save();

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createNote = async (req, res) => {
  try {
    const {
      title,
      description,
      branch,
      semester,
      subject,
      university,
      noteType,
      pages,
      fileSize,
      language,
      price,
      isPremium,
    } = req.body;

    const note = await Note.create({
      title,
      description,
      branch,
      semester,
      subject,
      university,
      noteType,
      pages,
      fileSize,
      language,
      price,
      isPremium,
      pdfUrl: req.file
        ? `/uploads/pdf/${req.file.filename}`
        : "",
      uploadedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Note Uploaded Successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note Not Found",
      });
    }

    Object.assign(note, req.body);

    if (req.file) {
      note.pdfUrl = `/uploads/pdf/${req.file.filename}`;
    }

    await note.save();

    res.status(200).json({
      success: true,
      message: "Note Updated Successfully",
      note,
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
    const note = await Note.findById(req.params.id);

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

export const searchNotes = async (req, res) => {
  try {
    const keyword = req.params.keyword;

    const notes = await Note.find({
      $or: [
        {
          title: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          subject: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          branch: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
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