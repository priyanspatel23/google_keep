const fs = require('fs');
const path = require('path');

const filesToVerify = [
    'src/main.jsx',
    'src/App.jsx',
    'src/App.css',
    'src/index.css',
    'src/redux/store.js',
    'src/redux/notesSlice.js',
    'src/components/Header.jsx',
    'src/components/Sidebar.jsx',
    'src/components/CreateNote.jsx',
    'src/components/NoteList.jsx',
    'src/components/NoteCard.jsx',
    'src/components/EditNoteModal.jsx',
    'src/utils/constants.js',
    'index.html',
    'package.json',
    'vite.config.js'
];

filesToVerify.forEach(f => {
    const p = path.resolve(process.cwd(), f);
    if (fs.existsSync(p)) {
        console.log(`✅ ${f} exists`);
    } else {
        console.log(`❌ ${f} MISSING`);
    }
});
