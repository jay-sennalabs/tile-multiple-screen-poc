
import { useState } from 'react';
import { DndContext, useSensor, useSensors, PointerSensor, DragOverlay, closestCorners } from '@dnd-kit/core';
import type { DragStartEvent, DragOverEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { GoldenLayoutContainer } from './layout/GoldenLayoutContainer';
import { useBoardStore } from './store/useBoardStore';
import type { Task } from './store/useBoardStore';
import { TaskCard } from './components/TaskCard';

export default function App() {
  const { tasks, lanes, setTasks } = useBoardStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the containers
    const activeTask = tasks.find(t => t.id === activeId);
    const overTask = tasks.find(t => t.id === overId);
    const overLane = lanes.find(l => l.id === overId);

    if (!activeTask) return;

    const activeLaneId = activeTask.laneId;
    let overLaneId = null;

    if (overLane) {
      overLaneId = overLane.id;
    } else if (overTask) {
      overLaneId = overTask.laneId;
    }

    if (!overLaneId) return;

    // Check Project Constraint
    const targetLane = lanes.find(l => l.id === overLaneId);
    if (!targetLane || targetLane.projectId !== activeTask.projectId) {
      return;
    }

    // If moving to a different lane
    if (activeLaneId !== overLaneId) {
      const activeIndex = tasks.findIndex(t => t.id === activeId);
      const overIndex = overTask ? tasks.findIndex(t => t.id === overId) : tasks.length + 1;

      let newTasks = [...tasks];
      newTasks[activeIndex] = { ...newTasks[activeIndex], laneId: overLaneId }; // Update laneId on the task object

      // Move to new position in array if over a task, else just update laneId (which effectively appends if we don't reorder)
      // But for smooth DnD, we should probably reorder.
      // However, dnd-kit's sortable expects items to be in the list.
      // If we just change laneId, it might jump to the end of that lane's list in the filtered view.
      // To fix "position not correct", we must insert it at the correct relative index.

      if (overTask) {
        newTasks = arrayMove(newTasks, activeIndex, overIndex);
      }

      setTasks(newTasks);
    }
    // If in same lane but reordering
    else if (activeLaneId === overLaneId && overTask && activeId !== overId) {
      const activeIndex = tasks.findIndex(t => t.id === activeId);
      const overIndex = tasks.findIndex(t => t.id === overId);

      if (activeIndex !== overIndex) {
        setTasks(arrayMove(tasks, activeIndex, overIndex));
      }
    }
  };

  const handleDragEnd = () => {
    setActiveTask(null);
    // Reordering logic could go here if we had an order field
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <GoldenLayoutContainer />
      <DragOverlay>
        {activeTask ? (
          <div>
            <TaskCard task={activeTask} isOverlay />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

