import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useBoardStore } from '../store/useBoardStore';
import { ChatMessageBubble } from '../components/ChatMessageBubble';

export const ChatWindow: React.FC = () => {
  const { chatMessages, addChatMessage } = useBoardStore();
  const [inputValue, setInputValue] = useState('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const fileNames = acceptedFiles.map(f => f.name);
      addChatMessage(`Uploaded ${acceptedFiles.length} files`, fileNames);
    }
  }, [addChatMessage]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    noClick: true,
    noKeyboard: true
  });

  const handleInternalDrop = (e: React.DragEvent) => {
    const internalFile = e.dataTransfer.getData('application/x-poc-file');
    if (internalFile) {
      e.preventDefault();
      e.stopPropagation();
      addChatMessage(`Attached document from workspace`, [internalFile]);
    }
  };

  const rootProps = getRootProps();

  const handleSend = () => {
    if (!inputValue.trim()) return;
    addChatMessage(inputValue);
    setInputValue('');
  };


  return (
    <div
      className="h-full flex flex-col bg-white relative"
      {...rootProps}
      onDrop={(e) => {
        if (e.dataTransfer.types.includes('application/x-poc-file')) {
          handleInternalDrop(e);
        } else {
          rootProps.onDrop?.(e);
        }
      }}
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes('application/x-poc-file')) {
          e.preventDefault(); // Allow drop
        }
        rootProps.onDragOver?.(e);
      }}
    >
      <input {...getInputProps()} />

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {chatMessages.map(msg => (
          <ChatMessageBubble key={msg.id} message={msg} />
        ))}
      </div>

      {/* Drag Overlay */}
      {isDragActive && (
        <div className="absolute inset-0 bg-blue-500/10 border-2 border-blue-500 border-dashed m-2 rounded-lg flex items-center justify-center pointer-events-none z-10">
          <p className="text-blue-600 font-bold">Drop files here to attach</p>
        </div>
      )}

      {/* Input Area */}
      <div className="p-3 border-t border-gray-200 flex gap-2 z-20 bg-white">
        <input
          type="text"
          className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          placeholder="Type a message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
};
