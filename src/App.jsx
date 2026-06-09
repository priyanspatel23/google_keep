import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { addNote } from './redux/notesSlice';
import { toggleSidebar, setSidebarOpen, setActiveTab, setSearchQuery, setViewMode, setTheme } from './redux/uiSlice';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CreateNote from './components/CreateNote';
import NoteList from './components/NoteList';
import EditNoteModal from './components/EditNoteModal';
import { AnimatePresence } from 'framer-motion';
import './App.css';

const App = () => {
  const [editingNote, setEditingNote] = useState(null);
  const dispatch = useDispatch();

  const { isSidebarOpen, activeTab, searchQuery, viewMode, theme } = useSelector((state) => state.ui);
  const notes = useSelector((state) => state.notes.items);

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Handle image paste
  useEffect(() => {
    const handlePaste = (e) => {
      const items = (e.clipboardData || e.originalEvent.clipboardData).items;
      for (const item of items) {
        if (item.type.includes('image')) {
          const file = item.getAsFile();
          const reader = new FileReader();
          reader.onload = (event) => {
            dispatch(addNote({
              id: uuidv4(),
              title: '',
              content: '',
              image: event.target.result,
            }));
          };
          reader.readAsDataURL(file);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [dispatch]);

  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (activeTab === 'archive') return note.archived && !note.trash;
      if (activeTab === 'trash') return note.trash;
      if (activeTab === 'notes') return !note.archived && !note.trash;
      return true;
    });
  }, [notes, activeTab, searchQuery]);

  return (
    <div className="app">
      <Header
        onMenuToggle={() => dispatch(toggleSidebar())}
        theme={theme}
        setTheme={(t) => dispatch(setTheme(t))}
        searchQuery={searchQuery}
        setSearchQuery={(q) => dispatch(setSearchQuery(q))}
        viewMode={viewMode}
        setViewMode={(m) => dispatch(setViewMode(m))}
      />

      <div className="app-body">
        <Sidebar
          isOpen={isSidebarOpen}
          activeTab={activeTab}
          setActiveTab={(t) => dispatch(setActiveTab(t))}
          onClose={() => dispatch(setSidebarOpen(false))}
        />

        <main className={`app-content ${isSidebarOpen ? 'shifted' : 'compact'} ${viewMode}`}>
          {activeTab === 'notes' && !searchQuery && <CreateNote />}

          <NoteList
            notes={filteredNotes}
            activeTab={activeTab}
            onEdit={setEditingNote}
            viewMode={viewMode}
          />
        </main>
      </div>

      <AnimatePresence>
        {editingNote && (
          <EditNoteModal
            note={editingNote}
            onClose={() => setEditingNote(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
