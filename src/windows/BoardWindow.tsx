import React from 'react';
import { useBoardStore } from '../store/useBoardStore';
import { LaneColumn } from '../components/LaneColumn';

interface Props {
  projectId?: string;
  allowedLanes?: string[];
}

export const BoardWindow: React.FC<Props> = ({ projectId = 'project-a', allowedLanes }) => {
  const { lanes, tasks } = useBoardStore();

  const projectLanes = lanes.filter(l =>
    l.projectId === projectId &&
    (!allowedLanes || allowedLanes.includes(l.id))
  );
  const projectTasks = tasks.filter(t => t.projectId === projectId);

  return (
    <div className="h-full w-full flex flex-col bg-white">
      <div className="p-2 bg-gray-50 border-b border-gray-200">
        <h2 className="text-sm font-bold text-gray-600 uppercase">Project: {projectId}</h2>
      </div>
      <div className="flex-1 flex gap-4 p-4 overflow-x-auto">
        {projectLanes.map(lane => (
          <LaneColumn
            key={lane.id}
            lane={lane}
            tasks={projectTasks.filter(t => t.laneId === lane.id)}
          />
        ))}
      </div>
    </div>
  );
};
