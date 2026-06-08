import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Lock, AlertCircle } from 'lucide-react';
import { mockMessages, mockTickets } from '@/lib/mockData';

/**
 * Conversation Page - TicketStream
 * Design: Modern SaaS Minimalism with Depth
 * - Split-pane layout (thread list on left, conversation on right)
 * - Message bubbles with role-based styling
 * - Internal notes with lock icon and distinct styling
 * - Smooth scroll and message animations
 */

export default function Conversation() {
  const [selectedTicketId, setSelectedTicketId] = useState(mockTickets[0].id);
  const [newMessage, setNewMessage] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);

  const selectedTicket = mockTickets.find(t => t.id === selectedTicketId);

  return (
    <div className="flex-1 overflow-hidden flex">
      {/* Thread List - Left Sidebar */}
      <div className="hidden lg:flex lg:w-80 flex-col border-r border-border bg-white">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Recent Tickets</h2>
        </div>
        <ScrollArea className="flex-1">
          <div className="space-y-2 p-4">
            {mockTickets.slice(0, 4).map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => setSelectedTicketId(ticket.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all duration-150 ${
                  selectedTicketId === ticket.id
                    ? 'bg-blue-50 border border-primary'
                    : 'bg-white border border-border hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">{ticket.id}</span>
                  <Badge variant="outline" className="text-xs">
                    {ticket.priority.charAt(0).toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-foreground truncate">{ticket.title}</p>
                <p className="text-xs text-muted-foreground">{ticket.customer}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Conversation Area - Right Main */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-white via-blue-50/30 to-white overflow-hidden">
        {/* Header */}
        {selectedTicket && (
          <div className="p-4 md:p-6 border-b border-border bg-white/80 backdrop-blur-sm">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold text-foreground mb-1">{selectedTicket.title}</h1>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">{selectedTicket.id}</span>
                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                    {selectedTicket.priority.charAt(0).toUpperCase() + selectedTicket.priority.slice(1)}
                  </Badge>
                  <span className="text-sm text-muted-foreground">From {selectedTicket.customer}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Assigned to</p>
                <p className="font-medium text-foreground">{selectedTicket.assignee || 'Unassigned'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="space-y-4 max-w-4xl">
            {mockMessages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'customer' ? 'justify-start' : 'justify-end'}`}
              >
                {/* Internal Note */}
                {message.isInternal ? (
                  <Card className="max-w-md p-4 border-0 shadow-sm bg-amber-50 border-l-4 border-amber-300">
                    <div className="flex items-start gap-3">
                      <Lock className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-amber-900 text-sm">Internal Note</p>
                          <span className="text-xs text-amber-700">{message.timestamp}</span>
                        </div>
                        <p className="text-sm text-amber-900">{message.content}</p>
                      </div>
                    </div>
                  </Card>
                ) : (
                  /* Regular Message */
                  <div className={`max-w-md ${message.role === 'customer' ? 'mr-auto' : 'ml-auto'}`}>
                    <Card
                      className={`p-4 border-0 shadow-sm ${
                        message.role === 'customer'
                          ? 'bg-white border border-border'
                          : 'bg-primary text-primary-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </Card>
                    <div className={`flex items-center gap-2 mt-1 text-xs text-muted-foreground ${
                      message.role === 'customer' ? 'justify-start' : 'justify-end'
                    }`}>
                      <span className="font-medium">{message.author}</span>
                      <span>{message.timestamp}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 md:p-6 border-t border-border bg-white/80 backdrop-blur-sm">
          <div className="max-w-4xl">
            {/* Internal Note Toggle */}
            <div className="mb-4 flex items-center gap-2">
              <input
                type="checkbox"
                id="internal-note"
                checked={isInternalNote}
                onChange={(e) => setIsInternalNote(e.target.checked)}
                className="w-4 h-4 rounded border-border cursor-pointer"
              />
              <label htmlFor="internal-note" className="text-sm text-muted-foreground cursor-pointer flex items-center gap-2">
                <Lock className="w-3 h-3" />
                Internal note (not visible to customer)
              </label>
            </div>

            {/* Message Input */}
            <div className="flex gap-3">
              <Textarea
                placeholder={isInternalNote ? 'Add an internal note...' : 'Type your response...'}
                className="resize-none border-border bg-white"
                rows={3}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button
                className="bg-primary hover:bg-primary/90 text-primary-foreground self-end"
                size="lg"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
