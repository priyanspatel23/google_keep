import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import {
  Bell, Palette, Image as ImageIcon, Archive,
  MoreVertical, X, RotateCcw, RotateCw, Pin, PinOff, Trash2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { updateNote, archiveNote, deleteNote } from '../redux/notesSlice';
import { COLORS } from '../utils/constants';
import './EditNoteModal.css';

const EditNoteModal = ({ note, onClose }) => {
  const dispatch = useDispatch();
  const [editedNote, setEditedNote] = useState(note);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...editedNote, [name]: value };
    setEditedNote(updated);
    dispatch(updateNote(updated));
  };

  const handleAction = (type, value) => {
    const updated = { ...editedNote, [type]: value };
    setEditedNote(updated);
    dispatch(updateNote(updated));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        handleAction('image', event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        layoutId={note.id}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className={`edit-modal ${editedNote.color !== 'transparent' ? 'has-bg' : ''}`}
        onClick={e => e.stopPropagation()}
        style={{ backgroundColor: editedNote.color !== 'transparent' ? editedNote.color : 'var(--surface)' }}
      >
        <div className="modal-content-wrapper">
          <div className="modal-image-area">
            {editedNote.image && (
              <div className="modal-img-container">
                <img src={editedNote.image} alt="" />
                <button className="remove-img icon-btn" onClick={() => handleAction('image', null)}>
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="modal-header">
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={editedNote.title}
              onChange={handleChange}
            />
            <button
              className={`pin-btn icon-btn ${editedNote.pinned ? 'active' : ''}`}
              onClick={() => handleAction('pinned', !editedNote.pinned)}
            >
              {editedNote.pinned ? <PinOff size={22} /> : <Pin size={22} />}
            </button>
          </div>

          <div className="modal-body">
            <textarea
              name="content"
              placeholder="Note"
              value={editedNote.content}
              onChange={handleChange}
              autoFocus
            />
          </div>
        </div>

        <div className="modal-footer">
          <div className="footer-actions">
            <button className="icon-btn"><Bell size={18} /></button>
            <div className="color-picker-trigger">
              <button className="icon-btn" onClick={() => setShowColorPicker(!showColorPicker)}>
                <Palette size={18} />
              </button>
              {showColorPicker && (
                <div className="color-dropdown">
                  {COLORS.map(c => (
                    <div
                      key={c.color}
                      className={`color-dot ${editedNote.color === c.color ? 'active' : ''}`}
                      style={{ backgroundColor: c.color }}
                      onClick={() => {
                        handleAction('color', c.color);
                        setShowColorPicker(false);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            <button className="icon-btn" onClick={() => fileInputRef.current.click()}><ImageIcon size={18} /></button>
            <button className="icon-btn" onClick={() => {
              dispatch(archiveNote(editedNote.id));
              onClose();
            }}><Archive size={18} /></button>
            <button className="icon-btn" onClick={() => {
              dispatch(deleteNote(editedNote.id));
              onClose();
            }}><Trash2 size={18} /></button>
            <button className="icon-btn"><MoreVertical size={18} /></button>
            <button className="icon-btn"><RotateCcw size={18} /></button>
            <button className="icon-btn"><RotateCw size={18} /></button>
          </div>
          <button className="close-btn" onClick={onClose}>Close</button>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleImageUpload}
          accept="image/*"
        />
      </motion.div>
    </div>
  );
};

export default EditNoteModal;
