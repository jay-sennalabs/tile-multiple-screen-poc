import React from 'react';

const MOCK_FILES = [
  { name: 'Project_Specs.pdf', type: 'pdf' },
  { name: 'Design_Mockup.png', type: 'image' },
  { name: 'Budget_2025.xlsx', type: 'excel' },
  { name: 'Notes.txt', type: 'text' },
];

export const DocumentWindow: React.FC = () => {
  const handleDragStart = (e: React.DragEvent, fileName: string) => {
    e.dataTransfer.setData('application/x-poc-file', fileName);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="h-full p-4 bg-white overflow-y-auto">
      <h3 className="font-bold text-gray-700 mb-4">Documents</h3>
      <div className="grid grid-cols-2 gap-3">
        {MOCK_FILES.map((file) => (
          <div
            key={file.name}
            draggable
            onDragStart={(e) => handleDragStart(e, file.name)}
            className="p-4 border border-gray-200 rounded hover:bg-gray-50 cursor-grab active:cursor-grabbing flex flex-col items-center text-center"
          >
            <div className="text-2xl mb-2">📄</div>
            <span className="text-sm text-gray-600 break-all">{file.name}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-400 text-center">
        Drag these files to the Chat Window
      </p>
    </div>
  );
};
