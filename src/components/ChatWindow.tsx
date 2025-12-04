import React, { useState } from 'react';
import { Send, Paperclip, File as FileIcon, Image as ImageIcon } from 'lucide-react';
import { useFileHandling } from '../hooks/useFileHandling';
import clsx from 'clsx';

interface ChatWindowProps {
  title: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ title }) => {
  const [messages, setMessages] = useState<{ id: number; text: string; sender: 'me' | 'other' }[]>([
    { id: 1, text: 'Hello! Drag files here.', sender: 'other' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const { files, isDragging, getRootProps, getInputProps, pasteEvents } = useFileHandling();

  const handleSend = () => {
    if (!inputValue.trim() && files.length === 0) return;

    setMessages(prev => [...prev, {
      id: Date.now(),
      text: inputValue,
      sender: 'me'
    }]);
    setInputValue('');
    // In a real app, we would clear files here too after sending
  };

  return (
    <div
      className={clsx(
        "flex flex-col h-full w-full bg-slate-900 text-white relative transition-colors duration-200",
        isDragging && "bg-slate-800 ring-4 ring-blue-500/50"
      )}
      {...getRootProps()}
      {...pasteEvents}
    >
      <input {...getInputProps()} />
      {/* Header */}
      <div className="h-10 bg-slate-950 flex items-center px-4 border-b border-slate-800 select-none">
        <span className="font-semibold text-sm text-slate-300">{title}</span>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={clsx(
            "max-w-[80%] p-3 rounded-lg text-sm",
            msg.sender === 'me' ? "bg-blue-600 ml-auto" : "bg-slate-800"
          )}>
            {msg.text}
          </div>
        ))}

        {/* File Previews */}
        {files.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {files.map((file, idx) => (
              <div key={idx} className="bg-slate-800 border border-slate-700 p-2 rounded flex items-center gap-2 text-xs animate-in fade-in zoom-in duration-200">
                {file.type.startsWith('image/') ? <ImageIcon size={14} className="text-purple-400" /> : <FileIcon size={14} className="text-blue-400" />}
                <span className="max-w-[100px] truncate">{file.name}</span>
                <span className="text-slate-500">{(file.size / 1024).toFixed(1)} KB</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drag Overlay */}
      {isDragging && (
        <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-sm flex items-center justify-center pointer-events-none z-50">
          <div className="bg-slate-900 p-4 rounded-xl border border-blue-500 shadow-xl flex flex-col items-center gap-2">
            <Paperclip size={32} className="text-blue-400" />
            <span className="font-bold text-blue-100">Drop files to upload</span>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message or paste an image..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded transition-colors"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
