import React, { useState, useRef, useEffect } from 'react';
import { Send, ChefHat, BookOpen, Bike, Home, Bot, User, Activity } from 'lucide-react';
import { Message } from './types';
import { chain, LOGS } from './chain/multiagent';

const topics = {
  pasta: { icon: ChefHat, name: 'Cocina (Pasta)', color: 'text-orange-500' },
  study: { icon: BookOpen, name: 'Técnicas de Estudio', color: 'text-blue-500' },
  bicycle: { icon: Bike, name: 'Uso Seguro de Bicicleta', color: 'text-green-500' },
  cleaning: { icon: Home, name: 'Limpieza del Hogar', color: 'text-purple-500' }
};

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '¡Hola! Soy Cotidiana, un agente conversacional multiagente para consejos prácticos. Puedo ayudarte con: cocinar pasta, técnicas de estudio, uso seguro de bicicleta y limpieza del hogar. ¿En qué te puedo ayudar?',
      isUser: false,
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simular tiempo de procesamiento del agente
    setTimeout(() => {
      // Ejecutar la cadena de agentes
      const agentResponse = chain(inputText);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: agentResponse.text,
        isUser: false,
        timestamp: new Date(),
        topic: agentResponse.topic || undefined,
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800 + Math.random() * 400);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Cotidiana</h1>
            <p className="text-sm text-gray-600">Agente Conversacional Multiagente</p>
          </div>
          <button
            onClick={() => setShowLogs(!showLogs)}
            className="ml-auto p-2 text-gray-500 hover:text-gray-700 transition-colors"
            title="Ver logs del sistema"
          >
            <Activity className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Logs Panel */}
      {showLogs && (
        <div className="bg-gray-900 text-green-400 p-4 text-xs font-mono max-h-40 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-green-300 mb-2">LOGS DEL SISTEMA:</h3>
            {LOGS.slice(-5).map((log, idx) => (
              <div key={idx} className="mb-1">
                <span className="text-yellow-400">[{log.timestamp.toLocaleTimeString()}]</span>{' '}
                Query: "{log.query.substring(0, 30)}..." | 
                Flags: {JSON.stringify(log.flags)} | 
                Time: {log.ms}ms
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Topics Bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-2">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-4 justify-center">
          {Object.entries(topics).map(([key, topic]) => {
            const Icon = topic.icon;
            return (
              <div key={key} className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full">
                <Icon className={`w-4 h-4 ${topic.color}`} />
                <span className="text-sm text-gray-700">{topic.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 max-w-4xl mx-auto p-4">
        <div className="space-y-4 pb-20">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${
                message.isUser ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.isUser 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
              }`}>
                {message.isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-md lg:max-w-lg ${
                message.isUser ? 'text-right' : 'text-left'
              }`}>
                <div className={`inline-block p-3 rounded-lg ${
                  message.isUser
                    ? 'bg-blue-500 text-white rounded-br-sm'
                    : 'bg-white text-gray-900 border border-gray-200 rounded-bl-sm shadow-sm'
                }`}>
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  {message.topic && !message.isUser && (
                    <div className="flex items-center gap-1 mt-2 pt-2 border-t border-gray-100">
                      {React.createElement(topics[message.topic as keyof typeof topics].icon, {
                        className: `w-3 h-3 ${topics[message.topic as keyof typeof topics].color}`
                      })}
                      <span className="text-xs text-gray-500">
                        {topics[message.topic as keyof typeof topics].name}
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white border border-gray-200 rounded-lg rounded-bl-sm p-3 shadow-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe tu consulta sobre pasta, estudio, bicicleta o limpieza..."
                className="w-full p-3 pr-12 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={1}
                style={{ minHeight: '44px', maxHeight: '120px' }}
                disabled={isTyping}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="w-11 h-11 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Sistema académico multiagente - Buscar → Analizar → Redactar + Guardrails + Log
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;