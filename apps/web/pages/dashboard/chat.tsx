import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation } from 'react-query';
import { Layout } from '../../components/Layout';
import { api } from '../../lib/api';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { isLoading: isLoadingHistory } = useQuery(
    'chat-history',
    () => api.getChatHistory(),
    {
      onSuccess: (data) => {
        if (Array.isArray(data)) {
          setMessages(data);
        }
      },
    }
  );

  const sendMessageMutation = useMutation(
    (message: string) => api.sendChatMessage(message),
    {
      onSuccess: (response) => {
        if (response.reply) {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              role: 'assistant',
              content: response.reply,
              timestamp: new Date().toISOString(),
            },
          ]);
        }
      },
      onError: (error) => {
        console.error('Failed to send message:', error);
      },
    }
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    await sendMessageMutation.mutateAsync(inputValue);
  };

  return (
    <Layout>
      <div className="h-screen max-h-[calc(100vh-200px)] flex flex-col">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Study Assistant</h1>
          <p className="text-gray-600 mt-1">
            Get help with your studies using AI
          </p>
        </div>

        <div className="flex-1 overflow-y-auto mt-6 mb-4 space-y-4">
          {isLoadingHistory ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading chat history...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-600 text-lg mb-2">
                  Start a conversation with your AI study assistant
                </p>
                <p className="text-gray-500 text-sm">
                  Ask about difficult concepts, get study tips, or plan your learning
                </p>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-2 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.role === 'user'
                        ? 'text-indigo-100'
                        : 'text-gray-500'
                    }`}
                  >
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))
          )}

          {sendMessageMutation.isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me anything about your studies..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            disabled={sendMessageMutation.isLoading}
          />
          <button
            type="submit"
            disabled={sendMessageMutation.isLoading || !inputValue.trim()}
            className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Send
          </button>
        </form>
      </div>
    </Layout>
  );
}
