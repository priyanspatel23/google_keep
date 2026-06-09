import React from 'react';
import { Lightbulb, Bell, Pencil, Archive, Trash2 } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'notes', label: 'Notes', icon: <Lightbulb size={22} /> },
    { id: 'reminders', label: 'Reminders', icon: <Bell size={22} /> },
    { id: 'edit-labels', label: 'Edit labels', icon: <Pencil size={22} /> },
    { id: 'archive', label: 'Archive', icon: <Archive size={22} /> },
    { id: 'trash', label: 'Trash', icon: <Trash2 size={22} /> },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <nav>
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <div className="nav-icon">{item.icon}</div>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      <footer className="sidebar-footer">
        Open-source Keep Clone
      </footer>
    </aside>
  );
};

export default Sidebar;
