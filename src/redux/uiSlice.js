import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        isSidebarOpen: true,
        activeTab: 'notes',
        searchQuery: '',
        viewMode: 'grid',
        theme: localStorage.getItem('keep-theme') || 'light'
    },
    reducers: {
        toggleSidebar: (state) => {
            state.isSidebarOpen = !state.isSidebarOpen;
        },
        setSidebarOpen: (state, { payload }) => {
            state.isSidebarOpen = payload;
        },
        setActiveTab: (state, { payload }) => {
            state.activeTab = payload;
        },
        setSearchQuery: (state, { payload }) => {
            state.searchQuery = payload;
        },
        setViewMode: (state, { payload }) => {
            state.viewMode = payload;
        },
        setTheme: (state, { payload }) => {
            state.theme = payload;
            localStorage.setItem('keep-theme', payload);
        }
    }
});

export const {
    toggleSidebar,
    setSidebarOpen,
    setActiveTab,
    setSearchQuery,
    setViewMode,
    setTheme
} = uiSlice.actions;

export default uiSlice.reducer;
