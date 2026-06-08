import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, Phone, X, Circle } from 'lucide-react';

/**
 * Live Chat Page - TicketStream
 * Design: Modern SaaS Minimalism with Depth
 * - Active chat sessions list on left
 * - Chat conversation in main area
 * - Real-time status indicators
 * - Quick action buttons
 */

interface ChatSession {
  id: string;
  visitorName: string;
  email: string;
  status: 'active' | 'waiting' | 'idle';
  duration: string;
  lastMessage: string;
  avatar: string;
}

const mockChatSessions: ChatSession[] = [
  {
    id: '1',
    visitorName: 'John Smith',
    email: 'john@example.com',
    status: 'active',
    duration: '5 min',
    lastMessage: 'Can you help me with my order?',
    avatar: 'JS',
  },
  {
    id: '2',
    visitorName: 'Emma Davis',
    email: 'emma@example.com',
    status: 'waiting',
    duration: '2 min',
    lastMessage: 'Hello, I need assistance',
    avatar: 'ED',
  },
  {
    id: '3',
    visitorName: 'Michael Chen',
    email: 'michael@example.com',
    status: 'idle',
    duration: '15 min',
    lastMessage: 'Thanks for your help!',
    avatar: 'MC',
  },
  {
    id: '4',
    visitorName: 'Sarah Wilson',
    email: 'sarah@example.com',
    status: 'active',
    duration: '8 min',
    lastMessage: 'I have a question about pricing',
    avatar: 'SW',
  },
];

const mockChatMessages = [
  { id: '1', author: 'John Smith', role: 'visitor', content: 'Hi, I need help with my order #12345', timestamp: '10:30 AM' },
  { id: '2', author: 'Support Agent', role: 'agent', content: 'Hello John! I\'d be happy to help. What seems to be the issue?', timestamp: '10:31 AM' },
  { id: '3', author: 'John Smith', role: 'visitor', content: 'The item I received is damaged. Can I get a replacement?', timestamp: '10:32 AM' },
  { id: '4', author: 'Support Agent', role: 'agent', content: 'I\'m sorry to hear that! We\'ll definitely send you a replacement. Can you provide a photo of the damage?', timestamp: '10:33 AM' },
  { id: '5', author: 'John Smith', role: 'visitor', content: 'Sure, let me take a photo and send it over.', timestamp: '10:34 AM' },
];

export default function LiveChat() {
  const [selectedSession, setSelectedSession] = useState(mockChatSessions[0].id);
  const [newMessage, setNewMessage] = useState('');

  const activeSession = mockChatSessions.find(s => s.id === selectedSession);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'waiting':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'idle':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIndicator = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'waiting':
        return 'bg-orange-500';
      case 'idle':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className="flex-1 overflow-hidden flex">
      {/* Chat Sessions List - Left Sidebar */}
      <div className="hidden lg:flex lg:w-80 flex-col border-r border-border bg-white">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-foreground mb-3">Active Chats</h2>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              {mockChatSessions.filter(s => s.status === 'active').length} Active
            </Badge>
            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              {mockChatSessions.filter(s => s.status === 'waiting').length} Waiting
            </Badge>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="space-y-2 p-4">
            {mockChatSessions.map(session => (
              <div
                key={session.id}
                onClick={() => setSelectedSession(session.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all duration-150 ${
                  selectedSession === session.id
                    ? 'bg-blue-50 border border-primary'
                    : 'bg-white border border-border hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start gap-3 mb-2">
                  <div className="relative">
                    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                      {session.avatar}
                    </div>
                    <Circle className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusIndicator(session.status)} rounded-full border-2 border-white`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{session.visitorName}</p>
                    <p className="text-xs text-muted-foreground truncate">{session.email}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className={getStatusColor(session.status)}>
                    {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{session.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area - Right Main */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-white via-blue-50/30 to-white overflow-hidden">
        {/* Header */}
        {activeSession && (
          <div className="p-4 md:p-6 border-b border-border bg-white/80 backdrop-blur-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                    {activeSession.avatar}
                  </div>
                  <Circle className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusIndicator(activeSession.status)} rounded-full border-2 border-white`} />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-foreground">{activeSession.visitorName}</h1>
                  <p className="text-sm text-muted-foreground">{activeSession.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-border">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="border-border">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Duration: {activeSession.duration}</span>
              <Badge variant="outline" className={getStatusColor(activeSession.status)}>
                {activeSession.status.charAt(0).toUpperCase() + activeSession.status.slice(1)}
              </Badge>
            </div>
          </div>
        )}

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="space-y-4 max-w-2xl">
            {mockChatMessages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.role === 'visitor' ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-xs ${message.role === 'visitor' ? 'mr-auto' : 'ml-auto'}`}>
                  <Card
                    className={`p-3 border-0 shadow-sm ${
                      message.role === 'visitor'
                        ? 'bg-white border border-border'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </Card>
                  <div className={`flex items-center gap-2 mt-1 text-xs text-muted-foreground ${
                    message.role === 'visitor' ? 'justify-start' : 'justify-end'
                  }`}>
                    <span>{message.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 md:p-6 border-t border-border bg-white/80 backdrop-blur-sm">
          <div className="max-w-2xl flex gap-3">
            <Input
              placeholder="Type your message..."
              className="border-border bg-white"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
