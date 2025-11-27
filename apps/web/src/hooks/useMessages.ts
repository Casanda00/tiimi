'use client';

import { useEffect, useState } from 'react';
import { useSocket } from './useSocket';
import { useAuthStore } from '@/lib/store';

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  sender?: {
    id: string;
    name: string;
    email: string;
  };
}

export function useMessages(receiverId?: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const { socket, isConnected, emit, on, off } = useSocket();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!isConnected) return;

    // Listen for new messages
    on('new_message', (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    // Listen for message sent confirmation
    on('message_sent', (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    // Listen for typing indicator
    on('user_typing', (data: { userId: string; isTyping: boolean }) => {
      if (data.userId === receiverId) {
        setIsTyping(data.isTyping);
        if (data.isTyping) {
          setTimeout(() => setIsTyping(false), 3000);
        }
      }
    });

    return () => {
      off('new_message');
      off('message_sent');
      off('user_typing');
    };
  }, [isConnected, receiverId]);

  const sendMessage = (content: string) => {
    if (!receiverId || !content.trim()) return;

    emit('send_message', {
      receiverId,
      content: content.trim(),
    });
  };

  const sendTypingIndicator = (isTyping: boolean) => {
    if (!receiverId) return;

    emit('typing', {
      receiverId,
      isTyping,
    });
  };

  return {
    messages,
    isTyping,
    sendMessage,
    sendTypingIndicator,
    isConnected,
  };
}
