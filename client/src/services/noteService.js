import API from "./api";

const noteService = {
  getAllNotes: async () => {
    const response = await API.get("/notes");
    return response.data;
  },

  getNoteById: async (id) => {
    const response = await API.get(`/notes/${id}`);
    return response.data;
  },

  searchNotes: async (keyword) => {
    const response = await API.get(
      `/notes/search/${keyword}`
    );
    return response.data;
  },

  uploadNote: async (formData) => {
    const response = await API.post(
      "/notes",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  updateNote: async (id, formData) => {
    const response = await API.put(
      `/notes/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  deleteNote: async (id) => {
    const response = await API.delete(`/notes/${id}`);
    return response.data;
  },

  getPremiumNotes: async () => {
    const response = await API.get("/notes");

    return {
      ...response.data,
      notes: response.data.notes.filter(
        (note) => note.isPremium
      ),
    };
  },

  getFreeNotes: async () => {
    const response = await API.get("/notes");

    return {
      ...response.data,
      notes: response.data.notes.filter(
        (note) => !note.isPremium
      ),
    };
  },

  getBranchNotes: async (branch) => {
    const response = await API.get("/notes");

    return {
      ...response.data,
      notes: response.data.notes.filter(
        (note) => note.branch === branch
      ),
    };
  },

  getSemesterNotes: async (semester) => {
    const response = await API.get("/notes");

    return {
      ...response.data,
      notes: response.data.notes.filter(
        (note) => Number(note.semester) === Number(semester)
      ),
    };
  },
};

export default noteService;