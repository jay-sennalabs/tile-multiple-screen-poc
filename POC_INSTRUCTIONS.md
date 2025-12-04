# Tile-based Multi-Window POC

This project demonstrates a multi-window workspace using **Golden Layout** for window management and **React** + **Zustand** for state.

## 🚀 How to Run

1.  **Install Dependencies** (if not already):
    ```bash
    npm install
    ```
2.  **Start Dev Server**:
    ```bash
    npm run dev
    ```
3.  Open the browser at the URL provided (usually `http://localhost:5173`).

## 🎮 Features & Flow

### 1. Multi-Window Layout

- The app starts with a layout demonstrating **Cross-Project** capabilities:
  - **Project A Board**: Left side (Kanban for Project A).
  - **Project B Board**: Tabbed with Project A (Kanban for Project B).
  - **Team Chat**: Top right.
  - **Files**: Bottom right.
- **Move Windows**: Drag the header of any window to rearrange them. You can stack them (tabbed) or split them.
- **Resize**: Drag the borders between windows to resize.

### 2. Drag & Drop Tasks

- **Task -> Lane**: Drag a task card from one lane to another.
- **Constraint**: You can ONLY drag tasks within their own project's lanes. Dragging a Project A task to a Project B lane is prevented.
- **Cross-Window**: You can drag tasks between two windows of the _same_ project (if you split the Project A board into two windows).

### 3. Drag & Drop Files

- **Document -> Chat**:
  1.  Go to the **Files** window.
  2.  Drag a file icon (e.g., `Project_Specs.pdf`).
  3.  Drop it into the **Team Chat** window.
  4.  It will appear as an attachment in the chat.
- **External -> Chat**:
  1.  Drag a real file from your computer desktop.
  2.  Drop it into the **Team Chat** window.

## 🏗 Architecture

- **`GoldenLayoutContainer`**: Manages the layout engine. It uses React Portals to render React components into the DOM nodes created by Golden Layout. This ensures all components share the same Context (Zustand, DndContext).
- **`useBoardStore`**: A global Zustand store holding the state of Tasks, Lanes, Chat Messages, and **Open Windows**.
- **`dnd-kit`**: Handles the drag-and-drop logic for Tasks.
- **`react-dropzone`**: Handles file drops in the Chat window.

## 🔮 Phase 2 Recommendations (Production)

If moving to production, consider:

1.  **Persistence**: Save the Golden Layout config to `localStorage` or backend so users keep their layout after refresh.
2.  **Pop-out Windows**: Golden Layout supports popping windows into new browser windows. This requires handling state synchronization across windows (e.g., using `BroadcastChannel` or `SharedWorker`).
3.  **Backend Sync**: Connect `useBoardStore` to a WebSocket or Supabase for real-time collaboration.
4.  **Virtualization**: If lists (tasks/chat) get long, use `react-window` to improve performance.
5.  **Accessibility**: Ensure keyboard navigation works for moving focus between windows.
