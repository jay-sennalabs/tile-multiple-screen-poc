import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { Lane, Task } from '../store/useBoardStore';
import { TaskCard } from './TaskCard';

interface Props {
  lane: Lane;
  tasks: Task[];
}

export const LaneColumn: React.FC<Props> = ({ lane, tasks }) => {
  const { setNodeRef } = useDroppable({
    id: lane.id,
    data: { type: 'Lane', lane }
  });

  return (
    <div className="flex-1 min-w-[200px] bg-gray-100 rounded-lg p-2 flex flex-col h-full">
      <h3 className="font-bold text-gray-700 mb-3 px-2">{lane.title}</h3>
      <div ref={setNodeRef} className="flex-1 overflow-y-auto min-h-[100px]">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
};
