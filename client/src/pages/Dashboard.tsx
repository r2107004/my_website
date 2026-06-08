import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Clock, AlertCircle, CheckCircle2, TrendingUp, MessageSquare, BookOpen } from 'lucide-react';
import { dashboardMetrics } from '@/lib/mockData';

/**
 * Dashboard Page - TicketStream
 * Design: Modern SaaS Minimalism with Depth
 * - Sky blue primary color for key metrics and actions
 * - Orange accent for urgent/high-priority indicators
 * - Card-based layout with soft shadows and subtle depth
 * - Responsive grid with varied card sizes
 */

const chartData = [
  { name: 'Mon', tickets: 45, resolved: 38 },
  { name: 'Tue', tickets: 52, resolved: 42 },
  { name: 'Wed', tickets: 48, resolved: 40 },
  { name: 'Thu', tickets: 61, resolved: 55 },
  { name: 'Fri', tickets: 55, resolved: 48 },
  { name: 'Sat', tickets: 32, resolved: 28 },
  { name: 'Sun', tickets: 28, resolved: 24 },
];

const responseTimeData = [
  { name: 'Week 1', time: 32 },
  { name: 'Week 2', time: 28 },
  { name: 'Week 3', time: 25 },
  { name: 'Week 4', time: 22 },
];

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-white p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your support overview.</p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Total Tickets */}
          <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Total Tickets</p>
                <p className="text-3xl font-bold text-foreground">{dashboardMetrics.totalTickets}</p>
                <p className="text-xs text-muted-foreground mt-2">+12 this week</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
            </div>
          </Card>

          {/* Open Tickets */}
          <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Open Tickets</p>
                <p className="text-3xl font-bold text-foreground">{dashboardMetrics.openTickets}</p>
                <p className="text-xs text-muted-foreground mt-2">-5 from yesterday</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <AlertCircle className="w-5 h-5 text-accent" />
              </div>
            </div>
          </Card>

          {/* Avg Response Time */}
          <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Avg Response Time</p>
                <p className="text-3xl font-bold text-foreground">{dashboardMetrics.avgResponseTime}</p>
                <p className="text-xs text-green-600 mt-2">↓ 8% improvement</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </Card>

          {/* Customer Satisfaction */}
          <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Satisfaction</p>
                <p className="text-3xl font-bold text-foreground">{dashboardMetrics.customerSatisfaction}%</p>
                <p className="text-xs text-muted-foreground mt-2">Based on 234 ratings</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Ticket Volume Chart */}
          <Card className="p-6 border-0 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground mb-4">Ticket Volume</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" stroke="rgba(0,0,0,0.4)" />
                <YAxis stroke="rgba(0,0,0,0.4)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="tickets" fill="oklch(0.65 0.15 230)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="resolved" fill="oklch(0.68 0.21 45)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Response Time Trend */}
          <Card className="p-6 border-0 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground mb-4">Response Time Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" stroke="rgba(0,0,0,0.4)" />
                <YAxis stroke="rgba(0,0,0,0.4)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="time" 
                  stroke="oklch(0.65 0.15 230)" 
                  strokeWidth={2}
                  dot={{ fill: 'oklch(0.65 0.15 230)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Resolved Today */}
          <Card className="p-6 border-0 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Resolved Today</p>
                <p className="text-2xl font-bold text-foreground">{dashboardMetrics.resolvedToday}</p>
              </div>
            </div>
          </Card>

          {/* Pending Review */}
          <Card className="p-6 border-0 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold text-foreground">{dashboardMetrics.pendingTickets}</p>
              </div>
            </div>
          </Card>

          {/* Knowledge Base */}
          <Card className="p-6 border-0 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">KB Articles</p>
                <p className="text-2xl font-bold text-foreground">156</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
