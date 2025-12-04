import React from 'react';
import type { ChatMessage } from '../store/useBoardStore';

interface Props {
  message: ChatMessage;
}

export const ChatMessageBubble: React.FC<Props> = ({ message }) => {
  const isUser = message.sender === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-2`}>
      <div className={`max-w-[80%] rounded-lg p-3 ${isUser ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
        <p className="text-sm">{message.text}</p>
        {message.attachments && message.attachments.length > 0 && (
          <div className="mt-2 pt-2 border-t border-white/20">
            <p className="text-xs opacity-80 mb-1">Attachments:</p>
            {message.attachments.map((file, idx) => (
              <div key={idx} className="bg-black/10 rounded px-2 py-1 text-xs mb-1 truncate">
                📎 {file}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
