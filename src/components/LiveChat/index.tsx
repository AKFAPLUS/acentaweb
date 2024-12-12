import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import ChatButton from './ChatButton';
import ChatWindow from './ChatWindow';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClickAway = useCallback((event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const chatWindow = document.getElementById('chat-window');
    const chatButton = document.getElementById('chat-button');

    if (
      isOpen &&
      chatWindow &&
      chatButton &&
      !chatWindow.contains(target) &&
      !chatButton.contains(target)
    ) {
      setIsOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('click', handleClickAway);
    }
    return () => {
      document.removeEventListener('click', handleClickAway);
    };
  }, [isOpen, handleClickAway]);

  const toggleChat = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div id="chat-button">
        <ChatButton isOpen={isOpen} onClick={toggleChat} />
      </div>
      <AnimatePresence>
        {isOpen && <ChatWindow id="chat-window" />}
      </AnimatePresence>
    </>
  );
}