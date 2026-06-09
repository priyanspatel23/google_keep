import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEYS = {
  NOTES: 'keep-notes-data'
};

const loadState = () => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (serializedState === null) return [];
    return JSON.parse(serializedState);
  } catch (err) {
    console.warn("Could not load notes:", err);
    return [];
  }
};

const saveState = (items) => {
  try {
    const serializedState = JSON.stringify(items);
    localStorage.setItem(STORAGE_KEYS.NOTES, serializedState);
  } catch (err) {
    console.error("Critical: Failed to save notes:", err);
  }
};

const notesSlice = createSlice({
  name: 'notes',
  initialState: {
    items: loadState(),
  },
  reducers: {
    addNote: (state, { payload }) => {
      state.items.unshift({
        pinned: false,
        archived: false,
        trash: false,
        ...payload,
        createdAt: new Date().toISOString()
      });
      saveState(state.items);
    },
    updateNote: (state, { payload }) => {
      const idx = state.items.findIndex(n => n.id === payload.id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...payload };
        saveState(state.items);
      }
    },
    pinNote: (state, { payload: id }) => {
      const note = state.items.find(n => n.id === id);
      if (note) {
        note.pinned = !note.pinned;
        // If pinning, unarchive automatically
        if (note.pinned) note.archived = false;
        saveState(state.items);
      }
    },
    archiveNote: (state, { payload: id }) => {
      const note = state.items.find(n => n.id === id);
      if (note) {
        note.archived = !note.archived;
        if (note.archived) note.pinned = false; // Unpin if archived
        saveState(state.items);
      }
    },
    deleteNote: (state, { payload: id }) => {
      const note = state.items.find(n => n.id === id);
      if (note) {
        note.trash = true;
        note.pinned = false; // Unpin if trashed
        saveState(state.items);
      }
    },
    restoreNote: (state, { payload: id }) => {
      const note = state.items.find(n => n.id === id);
      if (note) {
        note.trash = false;
        saveState(state.items);
      }
    },
    permanentlyDeleteNote: (state, { payload: id }) => {
      state.items = state.items.filter(n => n.id !== id);
      saveState(state.items);
    },
    clearTrash: (state) => {
      state.items = state.items.filter(n => !n.trash);
      saveState(state.items);
    }
  }
});

export const {
  addNote,
  updateNote,
  pinNote,
  archiveNote,
  deleteNote,
  restoreNote,
  permanentlyDeleteNote,
  clearTrash
} = notesSlice.actions;

export default notesSlice.reducer;
