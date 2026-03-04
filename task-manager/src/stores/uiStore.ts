import {create} from "zustand";
import type {ReactNode} from "react";

interface UiState {
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list') => void;

    asideContent: ReactNode | null;
    asideTitle: string;
    openAside: (title: string, content: ReactNode) => void;
    closeAside: () => void;
}

export const useUiStore = create<UiState>()((set) => ({
    viewMode: 'grid',
    setViewMode: (mode) => set({viewMode: mode}),

    asideContent: null,
    asideTitle: '',
    openAside: (title, content) => set({asideTitle: title, asideContent: content}),
    closeAside: () => set({asideTitle: '', asideContent: null}),
}))