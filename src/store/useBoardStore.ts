import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export type Task = {
  id: string;
  title: string;
  laneId: string;
  projectId: string; // Added projectId
  description?: string;
};

export type Lane = {
  id: string;
  title: string;
  projectId: string; // Added projectId
};

export type ChatMessage = {
  id: string;
  sender: 'user' | 'system' | 'other';
  text: string;
  attachments?: string[]; // file names
};

export type WindowInfo = {
  id: string;
  type: string;
  title: string;
};

interface BoardState {
  tasks: Task[];
  lanes: Lane[];
  chatMessages: ChatMessage[];
  openWindows: WindowInfo[]; // Track open windows

  createTask: (title: string, laneId: string, projectId: string) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  moveTaskToLane: (taskId: string, laneId: string) => void;
  setTasks: (tasks: Task[]) => void;

  addChatMessage: (text: string, attachments?: string[]) => void;

  registerWindow: (window: WindowInfo) => void;
  unregisterWindow: (id: string) => void;
}

export const useBoardStore = create<BoardState>((set) => ({
  lanes: [
    // Project A Lanes
    { id: 'backlog-a', title: 'Backlog', projectId: 'project-a' },
    { id: 'review-a', title: 'Review', projectId: 'project-a' },
    { id: 'todo-a', title: 'To Do', projectId: 'project-a' },
    { id: 'doing-a', title: 'In Progress', projectId: 'project-a' },
    { id: 'done-a', title: 'Done', projectId: 'project-a' },
    // Project B Lanes
    { id: 'todo-b', title: 'To Do', projectId: 'project-b' },
    { id: 'doing-b', title: 'In Progress', projectId: 'project-b' },
    { id: 'done-b', title: 'Done', projectId: 'project-b' },
  ],
  tasks: [
    { id: 't1', title: 'Research Golden Layout', laneId: 'todo-a', projectId: 'project-a' },
    { id: 't2', title: 'Setup Vite Project', laneId: 'done-a', projectId: 'project-a' },
    { id: 't3', title: 'Implement Drag & Drop', laneId: 'doing-a', projectId: 'project-a' },
    { id: 't7', title: 'Future Feature 1', laneId: 'backlog-a', projectId: 'project-a' },
    { id: 't8', title: 'Future Feature 2', laneId: 'backlog-a', projectId: 'project-a' },
    { id: 't4', title: 'Test Multi-window', laneId: 'todo-a', projectId: 'project-a' },
    { id: 't5', title: 'Project B Task 1', laneId: 'todo-b', projectId: 'project-b' },
    { id: 't6', title: 'Project B Task 2', laneId: 'doing-b', projectId: 'project-b' },
  ],
  chatMessages: [
    { id: 'm1', sender: 'system', text: 'Welcome to the POC!' },
  ],
  openWindows: [],

  createTask: (title, laneId, projectId) => set((state) => ({
    tasks: [...state.tasks, { id: uuidv4(), title, laneId, projectId }]
  })),

  updateTask: (taskId, updates) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t)
  })),

  moveTaskToLane: (taskId, laneId) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, laneId } : t)
  })),

  setTasks: (tasks) => set({ tasks }),

  addChatMessage: (text, attachments) => set((state) => ({
    chatMessages: [...state.chatMessages, {
      id: uuidv4(),
      sender: 'user',
      text,
      attachments
    }]
  })),

  registerWindow: (window) => set((state) => ({
    openWindows: [...state.openWindows, window]
  })),

  unregisterWindow: (id) => set((state) => ({
    openWindows: state.openWindows.filter(w => w.id !== id)
  })),
}));
