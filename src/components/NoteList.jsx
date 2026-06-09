import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Lightbulb, Archive, Trash2 } from 'lucide-react';
import NoteCard from './NoteCard';
import './Notes.css';

const NoteList = ({ notes, activeTab, onEdit, viewMode }) => {
  if (notes.length === 0) {
    let icon = <Lightbulb size={120} strokeWidth={1} />;
    let message = "Notes that you add appear here";
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <p>No notes here yet</p>
      </div>
    );
  }

  const pinnedNotes = notes.filter(n => n.pinned && !n.trash && !n.archived);
  const otherNotes = notes.filter(n => !n.pinned || n.trash || n.archived);

  const renderSection = (title, items) => (
    <div className="notes-section">
      {title && <h4 className="section-title">{title}</h4>}
      <div className={`notes-grid ${viewMode}`}>
        <AnimatePresence mode="popLayout">
          {items.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={onEdit}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <div className="notes-container">
      {pinnedNotes.length > 0 && renderSection("Pinned", pinnedNotes)}
      {pinnedNotes.length > 0 && otherNotes.length > 0 && renderSection("Others", otherNotes)}
      {pinnedNotes.length === 0 && renderSection(null, otherNotes)}
    </div>
  );
};

export default NoteList;
