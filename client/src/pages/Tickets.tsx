import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { mockTickets } from '@/lib/mockData';

/**
 * Tickets Page - TicketStream
 * Design: Modern SaaS Minimalism with Depth
 * - Vertical list layout with inline actions
 * - Priority badges with color coding (orange for urgent/high, blue for normal)
 * - Status indicators with icons
 * - Hover effects with subtle lift and background shift
 */

const priorityColors = {
  urgent: 'bg-orange-100 text-orange-800 border-orange-200',
  high: 'bg-orange-50 text-orange-700 border-orange-100',
  normal: 'bg-blue-50 text-blue-700 border-blue-100',
  low: 'bg-gray-100 text-gray-700 border-gray-200',
};

const statusIcons = {
  open: { icon: AlertCircle, color: 'text-orange-500' },
  'in-progress': { icon: Clock, color: 'text-blue-500' },
  resolved: { icon: CheckCircle2, color: 'text-green-500' },
  closed: { icon: CheckCircle2, color: 'text-gray-400' },
};

export default function Tickets() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesPriority && matchesStatus && matchesSearch;
  });

  return (
    <div className="flex-1 overflow-auto">
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-white p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Ticket Queue</h1>
          <p className="text-muted-foreground">Manage and prioritize support tickets</p>
        </div>

        {/* Search and Filters */}
        <Card className="p-4 mb-6 border-0 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by title, customer, or ID..."
                className="pl-10 bg-white border-border"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Priority Filter */}
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="bg-white border-border">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="bg-white border-border">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Tickets List */}
        <div className="space-y-3">
          {filteredTickets.length === 0 ? (
            <Card className="p-12 border-0 shadow-sm text-center">
              <p className="text-muted-foreground">No tickets found matching your filters.</p>
            </Card>
          ) : (
            filteredTickets.map((ticket) => {
              const StatusIcon = statusIcons[ticket.status as keyof typeof statusIcons].icon;
              const statusColor = statusIcons[ticket.status as keyof typeof statusIcons].color;

              return (
                <Card
                  key={ticket.id}
                  className="p-4 border-0 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer bg-white"
                  onClick={() => setSelectedTicket(ticket.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Left Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-mono text-muted-foreground">{ticket.id}</span>
                        <Badge variant="outline" className={priorityColors[ticket.priority]}>
                          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <StatusIcon className={`w-4 h-4 ${statusColor}`} />
                          <span className="text-xs text-muted-foreground capitalize">{ticket.status.replace('-', ' ')}</span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-foreground mb-1 truncate">{ticket.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {ticket.customer} • {ticket.createdAt}
                      </p>
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col items-end gap-2 text-right">
                      {ticket.assignee && (
                        <div className="text-xs">
                          <p className="text-muted-foreground">Assigned to</p>
                          <p className="font-medium text-foreground">{ticket.assignee}</p>
                        </div>
                      )}
                      {ticket.responseTime && (
                        <div className="text-xs">
                          <p className="text-muted-foreground">Response</p>
                          <p className="font-medium text-primary">{ticket.responseTime}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
