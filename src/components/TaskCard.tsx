import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Task } from '../store/useBoardStore';

interface Props {
  task: Task;
  isOverlay?: boolean;
}

export const TaskCard: React.FC<Props> = ({ task, isOverlay }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id, data: { type: 'Task', task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  if (isOverlay) {
    return (
      <div
        className="bg-white p-3 rounded shadow-lg border border-blue-500 cursor-grabbing min-w-[200px]"
      >
        <h4 className="font-medium text-sm text-gray-800">{task.title}</h4>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white p-3 rounded shadow-sm mb-2 cursor-grab hover:shadow-md border border-gray-200"
    >
      <h4 className="font-medium text-sm text-gray-800">{task.title}</h4>
    </div>
  );
};
