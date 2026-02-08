
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  const renderContent = (content: string) => {
    // Split by new lines but filter out empty trailing strings
    const lines = content.split('\n');
    
    return lines.map((line, i) => {
      let processedLine = line.trim();
      if (!processedLine) return <div key={i} className="h-2" />;

      // 1. Handle Bold: **text**
      processedLine = processedLine.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      
      // 2. Handle Italics / Single Asterisk emphasis: *text*
      processedLine = processedLine.replace(/\*(.*?)\*/g, '<em>$1</em>');

      // 3. Handle Headers
      if (processedLine.startsWith('### ')) {
        return <h3 key={i} className="text-lg font-bold mt-4 mb-2 text-indigo-900" dangerouslySetInnerHTML={{ __html: processedLine.replace(/^###\s/, '') }} />;
      }
      if (processedLine.startsWith('## ')) {
        return <h2 key={i} className="text-xl font-bold mt-5 mb-3 text-indigo-950" dangerouslySetInnerHTML={{ __html: processedLine.replace(/^##\s/, '') }} />;
      }

      // 4. Handle Lists (detecting lines starting with - or *)
      // We check for starts with * or - followed by a space or another character
      const listMatch = processedLine.match(/^([-*])\s*(.*)/);
      if (listMatch) {
        const listContent = listMatch[2];
        return (
          <li key={i} className="ml-5 list-disc mb-1.5 leading-relaxed text-slate-700">
            <span dangerouslySetInnerHTML={{ __html: listContent }} />
          </li>
        );
      }

      // 5. Default paragraph
      return (
        <p key={i} className="mb-3 leading-relaxed text-slate-700" dangerouslySetInnerHTML={{ __html: processedLine }} />
      );
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 animate-fadeIn`}>
      <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-6 py-5 shadow-sm ${
        isUser 
          ? 'bg-indigo-600 text-white rounded-tr-none' 
          : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
      }`}>
        <div className={`text-[11px] uppercase tracking-wider mb-2 font-bold opacity-70 flex items-center gap-2 ${isUser ? 'text-indigo-100' : 'text-indigo-600'}`}>
          {isUser ? (
            <><i className="fa-solid fa-user-graduate"></i> Student</>
          ) : (
            <><i className="fa-solid fa-building-columns"></i> UniGuide Assistant</>
          )}
        </div>
        <div className="text-[15px]">
          {renderContent(message.content)}
        </div>
        <div className={`text-[10px] mt-3 opacity-40 text-right font-medium ${isUser ? 'text-indigo-100' : 'text-slate-400'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
