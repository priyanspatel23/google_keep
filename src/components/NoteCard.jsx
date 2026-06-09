import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import {
  Bell, Palette, Image as ImageIcon, Archive,
  MoreVertical, CheckCircle, Trash2, RotateCcw,
  Trash, X, Pin, PinOff
} from 'lucide-react';
import { motion } from 'framer-motion';
import { archiveNote, deleteNote, restoreNote, permanentlyDeleteNote, updateNote, pinNote } from '../redux/notesSlice';
import { COLORS } from '../utils/constants';
import './Notes.css';

const NoteCard = ({ note, onEdit }) => {
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const fileInputRef = useRef(null);

  const handleAction = (e, action, payload) => {
    e.stopPropagation();
    dispatch(action(payload));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        dispatch(updateNote({ id: note.id, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`note-card ${note.color !== 'transparent' ? 'has-bg' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowColorPicker(false);
      }}
      onClick={() => !note.trash && onEdit(note)}
      style={{ backgroundColor: note.color !== 'transparent' ? note.color : 'var(--surface)' }}
    >
      {!note.trash && (
        <button
          className={`pin-btn ${note.pinned ? 'active' : ''} ${isHovered ? 'visible' : ''}`}
          onClick={(e) => handleAction(e, pinNote, note.id)}
          title={note.pinned ? "Unpin note" : "Pin note"}
        >
          {note.pinned ? <PinOff size={18} /> : <Pin size={18} />}
        </button>
      )}

      {note.image && (
        <div className="note-card-image">
          <img src={note.image} alt="" />
          {isHovered && (
            <button
              className="remove-img-btn"
              onClick={(e) => handleAction(e, updateNote, { id: note.id, image: null })}
            >
              <X size={14} />
            </button>
          )}
        </div>
      )}

      <div className="note-card-body">
        {note.title && <h3 className="note-title">{note.title}</h3>}
        <div className="note-content">{note.content}</div>
      </div>

      <div className={`note-card-actions ${isHovered || showColorPicker ? 'visible' : ''}`}>
        {note.trash ? (
          <div className="trash-actions">
            <button className="icon-btn" title="Delete forever" onClick={(e) => handleAction(e, permanentlyDeleteNote, note.id)}>
              <Trash size={16} />
            </button>
            <button className="icon-btn" title="Restore" onClick={(e) => handleAction(e, restoreNote, note.id)}>
              <RotateCcw size={16} />
            </button>
          </div>
        ) : (
          <div className="standard-actions">
            <button className="icon-btn" title="Remind me"><Bell size={16} /></button>

            <div className="color-picker-wrapper">
              <button className="icon-btn" onClick={(e) => { e.stopPropagation(); setShowColorPicker(!showColorPicker); }}>
                <Palette size={16} />
              </button>
              {showColorPicker && (
                <div className="color-dropdown" onClick={e => e.stopPropagation()}>
                  {COLORS.map(c => (
                    <div
                      key={c.color}
                      className={`color-dot ${note.color === c.color ? 'active' : ''}`}
                      style={{ backgroundColor: c.color }}
                      title={c.name}
                      onClick={() => {
                        dispatch(updateNote({ id: note.id, color: c.color }));
                        setShowColorPicker(false);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            <button className="icon-btn" onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}>
              <ImageIcon size={16} />
            </button>
            <button className="icon-btn" onClick={(e) => handleAction(e, archiveNote, note.id)}>
              <Archive size={16} />
            </button>
            <button className="icon-btn" onClick={(e) => handleAction(e, deleteNote, note.id)}>
              <Trash2 size={16} />
            </button>
            <button className="icon-btn"><MoreVertical size={16} /></button>
          </div>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        className="hidden-file-input"
        accept="image/*"
      />
    </motion.div>
  );
};

export default NoteCard;
