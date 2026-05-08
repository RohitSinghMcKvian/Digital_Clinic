'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Loader, ChevronDown } from 'lucide-react';
import { findResponse, getWelcomeMessage } from '@/lib/chatbot/responses';
interface Message { id: string; text: string; isUser: boolean; quickReplies?: string[]; }
export default function Chatbot() {  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });  };

  useEffect(() => {    scrollToBottom();
  }, [messages, isTyping]);

  const handleOpen = () => {    if (messages.length === 0) {
      const welcome = getWelcomeMessage();      setMessages([{
        id: Date.now().toString(),
        text: welcome.response,
        isUser: false,
        quickReplies: welcome.quickReplies,
      }]);
    }
    setIsOpen(true);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage: Message = {      id: Date.now().toString(),
      text: input,
      isUser: true,    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');    setIsTyping(true);

    setTimeout(() => {
      const response = findResponse(userMessage.text);      const botMessage: Message = {
        id: Date.now().toString(),
        text: response.response,        isUser: false,
        quickReplies: response.quickReplies,
      };      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleQuickReply = (text: string) => {    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
    };
    setMessages((prev) => [...prev, userMessage]);    setIsTyping(true);
    setTimeout(() => {
      const response = findResponse(text);
      const botMessage: Message = {
        id: Date.now().toString(),
        text: response.response,
        isUser: false,
        quickReplies: response.quickReplies,
      };      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <>
      <AnimatePresence>        {isOpen && (
          <motion.div            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-4 md:right-8 w-[calc(100vw-2rem)] md:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden z-50"          >
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-4 flex items-center justify-between">              <div className="flex items-center gap-3">                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-white">Dr. Saha&apos;s Assistant</div>                  <div className="text-xs text-white/80">Online</div>
                </div>              </div>              <button
                onClick={() => setIsOpen(false)}                className="p-2 rounded-full hover:bg-white/20 transition-colors"
              >                <X className="w-5 h-5 text-white" />
              </button>            </div>

            <div className="h-80 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}                >
                  <div                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.isUser                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                        : 'bg-gray-100 text-gray-800'                      }`}
                    >                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    </div>                  </motion.div>              ))}
              {isTyping && (                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">                    <div className="flex gap-1">
                      <motion.div                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-gray-400"
                      />
                      <motion.div                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                        className="w-2 h-2 rounded-full bg-gray-400"
                      />                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}                        className="w-2 h-2 rounded-full bg-gray-400"
                      />                    </div>
                  </div>                </div>              )}
              <div ref={messagesEndRef} />            </div>

            <AnimatePresence>              {messages.length > 0 && messages[messages.length - 1]?.quickReplies && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-2"                >
                  <div className="flex flex-wrap gap-2">                    {messages[messages.length - 1].quickReplies?.map((reply) => (                      <button
                        key={reply}
                        onClick={() => handleQuickReply(reply)}                        className="px-3 py-1.5 text-xs rounded-full bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"                      >
                        {reply}                      </button>
                    ))}                  </div>                </motion.div>              )}
            </AnimatePresence>

            <div className="p-4 border-t bg-gray-50">
              <div className="flex gap-2">                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."                  className="flex-1 px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"                />
                <motion.button
                  whileHover={{ scale: 1.05 }}                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center text-white disabled:opacity-50"                >
                  <Send className="w-4 h-4" />
                </motion.button>              </div>
            </div>          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}        whileTap={{ scale: 0.9 }}
        onClick={handleOpen}
        className="fixed bottom-4 right-4 md:right-8 w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 shadow-2xl shadow-primary-500/40 flex items-center justify-center z-50"      >
        <AnimatePresence>          {!isOpen && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}            >
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.div>          )}
        </AnimatePresence>        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
      </motion.button>    </>
  );
}