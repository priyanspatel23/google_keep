import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import {
  Plus, CheckSquare, Image as ImageIcon, Bell,
  Palette, Archive, MoreVertical, X, Pin, PinOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { addNote } from '../redux/notesSlice';
import { COLORS } from '../utils/constants';
import './CreateNote.css';

const CreateNote = () => {
  const dispatch = useDispatch();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [note, setNote] = useState({ title: '', content: '', color: 'transparent', image: null });

  const containerRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        if (isExpanded) handleClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isExpanded, note, isPinned]);

  const handleClose = () => {
    if (note.title.trim() || note.content.trim() || note.image) {
      dispatch(addNote({
        ...note,
        id: uuidv4(),
        pinned: isPinned,
      }));
    }
    resetForm();
  };

  const resetForm = () => {
    setNote({ title: '', content: '', color: 'transparent', image: null });
    setIsExpanded(false);
    setShowColorPicker(false);
    setIsPinned(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNote(prev => ({ ...prev, image: event.target.result }));
        setIsExpanded(true);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="create-note-outer" ref={containerRef}>
      <motion.div
        layout
        className={`create-note-box ${note.color !== 'transparent' ? 'has-bg' : ''}`}
        style={{ backgroundColor: note.color !== 'transparent' ? note.color : 'var(--surface)' }}
      >
        {note.image && (
          <div className="create-image-preview">
            <img src={note.image} alt="" />
            <button className="remove-img" onClick={() => setNote(prev => ({ ...prev, image: null }))}>
              <X size={18} />
            </button>
          </div>
        )}

        <div className="create-inputs">
          {isExpanded && (
            <div className="title-row">
              <input
                type="text"
                placeholder="Title"
                value={note.title}
                onChange={e => setNote(prev => ({ ...prev, title: e.target.value }))}
              />
              <button
                className={`pin-btn ${isPinned ? 'active' : ''}`}
                onClick={() => setIsPinned(!isPinned)}
              >
                {isPinned ? <PinOff size={20} /> : <Pin size={20} />}
              </button>
            </div>
          )}

          <textarea
            placeholder="Take a note..."
            rows={isExpanded ? 3 : 1}
            value={note.content}
            onClick={() => setIsExpanded(true)}
            onChange={e => setNote(prev => ({ ...prev, content: e.target.value }))}
          />
        </div>

        {isExpanded ? (
          <div className="create-footer">
            <div className="footer-actions">
              <button className="icon-btn" title="Remind me"><Bell size={18} /></button>
              <div className="color-picker-trigger">
                <button className="icon-btn" onClick={() => setShowColorPicker(!showColorPicker)}>
                  <Palette size={18} />
                </button>
                {showColorPicker && (
                  <div className="color-dropdown">
                    {COLORS.map(c => (
                      <div
                        key={c.color}
                        className={`color-dot ${note.color === c.color ? 'active' : ''}`}
                        style={{ backgroundColor: c.color }}
                        onClick={() => {
                          setNote(prev => ({ ...prev, color: c.color }));
                          setShowColorPicker(false);
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
              <button className="icon-btn" onClick={() => fileInputRef.current.click()}><ImageIcon size={18} /></button>
              <button className="icon-btn" title="Archive" onClick={() => {
                dispatch(addNote({ ...note, id: uuidv4(), archived: true, pinned: false }));
                resetForm();
              }}><Archive size={18} /></button>
              <button className="icon-btn"><MoreVertical size={18} /></button>
            </div>
            <button className="close-btn" onClick={handleClose}>Close</button>
          </div>
        ) : (
          <div className="compact-actions">
            <button className="icon-btn"><CheckSquare size={20} /></button>
            <button className="icon-btn" onClick={() => fileInputRef.current.click()}><ImageIcon size={20} /></button>
          </div>
        )}
      </motion.div>

      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleImageUpload}
        accept="image/*"
      />
    </div>
  );
};

export default CreateNote;
