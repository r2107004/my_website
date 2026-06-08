export interface Ticket {
  id: string;
  title: string;
  priority: 'urgent' | 'high' | 'normal' | 'low';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  customer: string;
  assignee?: string;
  createdAt: string;
  lastUpdated: string;
  responseTime?: string;
}

export interface Message {
  id: string;
  author: string;
  role: 'customer' | 'support' | 'internal';
  content: string;
  timestamp: string;
  isInternal?: boolean;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  views: number;
  helpful: number;
  updatedAt: string;
}

export const mockTickets: Ticket[] = [
  {
    id: '#87542',
    title: 'Unable to access my account',
    priority: 'urgent',
    status: 'open',
    customer: 'Sarah Johnson',
    assignee: 'Alex Chen',
    createdAt: '2 hours ago',
    lastUpdated: '15 minutes ago',
    responseTime: '30m',
  },
  {
    id: '#87541',
    title: 'Billing issue - duplicate charge',
    priority: 'high',
    status: 'in-progress',
    customer: 'Michael Brown',
    assignee: 'Jordan Lee',
    createdAt: '4 hours ago',
    lastUpdated: '1 hour ago',
    responseTime: '45m',
  },
  {
    id: '#87540',
    title: 'Feature request: dark mode',
    priority: 'normal',
    status: 'open',
    customer: 'Emma Wilson',
    createdAt: '6 hours ago',
    lastUpdated: '3 hours ago',
    responseTime: '2h',
  },
  {
    id: '#87539',
    title: 'API integration not working',
    priority: 'high',
    status: 'in-progress',
    customer: 'David Martinez',
    assignee: 'Casey Park',
    createdAt: '8 hours ago',
    lastUpdated: '30 minutes ago',
    responseTime: '1h',
  },
  {
    id: '#87538',
    title: 'Password reset email not received',
    priority: 'normal',
    status: 'resolved',
    customer: 'Lisa Anderson',
    assignee: 'Alex Chen',
    createdAt: '1 day ago',
    lastUpdated: '20 hours ago',
    responseTime: '15m',
  },
  {
    id: '#87537',
    title: 'Slow performance on dashboard',
    priority: 'high',
    status: 'open',
    customer: 'Robert Taylor',
    createdAt: '1 day ago',
    lastUpdated: '12 hours ago',
    responseTime: '3h',
  },
];

export const mockMessages: Message[] = [
  {
    id: '1',
    author: 'Sarah Johnson',
    role: 'customer',
    content: 'Hi, I\'ve been trying to log in for the past hour but keep getting an error message.',
    timestamp: '2 hours ago',
  },
  {
    id: '2',
    author: 'Alex Chen',
    role: 'support',
    content: 'Hello Sarah! I\'m sorry to hear you\'re having trouble. Let me help you with that. Can you please share the exact error message you\'re seeing?',
    timestamp: '1 hour 55 minutes ago',
  },
  {
    id: '3',
    author: 'Sarah Johnson',
    role: 'customer',
    content: 'It says "Invalid credentials" but I\'m sure my password is correct. I tried resetting it but the email never arrived.',
    timestamp: '1 hour 50 minutes ago',
  },
  {
    id: '4',
    author: 'Alex Chen',
    role: 'support',
    content: 'I see. Let me check your account status on our end.',
    timestamp: '1 hour 45 minutes ago',
  },
  {
    id: '5',
    author: 'Alex Chen',
    role: 'internal',
    content: 'Internal note: Found that the account was locked due to multiple failed login attempts. Need to unlock and send password reset link manually.',
    timestamp: '1 hour 40 minutes ago',
    isInternal: true,
  },
  {
    id: '6',
    author: 'Alex Chen',
    role: 'support',
    content: 'I found the issue! Your account was temporarily locked for security. I\'ve unlocked it and sent you a fresh password reset link. Please check your email (including spam folder) and let me know if you need anything else.',
    timestamp: '1 hour 35 minutes ago',
  },
  {
    id: '7',
    author: 'Sarah Johnson',
    role: 'customer',
    content: 'Perfect! I got the email and was able to reset my password. I\'m logged in now. Thank you so much!',
    timestamp: '15 minutes ago',
  },
];

export const mockKnowledgeArticles: KnowledgeArticle[] = [
  {
    id: '1',
    title: 'Getting Started with TicketStream',
    category: 'Getting Started',
    views: 1250,
    helpful: 1180,
    updatedAt: '2 weeks ago',
  },
  {
    id: '2',
    title: 'How to Reset Your Password',
    category: 'Account',
    views: 3420,
    helpful: 3210,
    updatedAt: '1 month ago',
  },
  {
    id: '3',
    title: 'API Documentation and Integration Guide',
    category: 'API',
    views: 890,
    helpful: 750,
    updatedAt: '3 days ago',
  },
  {
    id: '4',
    title: 'Billing and Subscription FAQ',
    category: 'Billing',
    views: 2100,
    helpful: 1950,
    updatedAt: '1 week ago',
  },
  {
    id: '5',
    title: 'Troubleshooting Login Issues',
    category: 'Account',
    views: 1890,
    helpful: 1650,
    updatedAt: '5 days ago',
  },
  {
    id: '6',
    title: 'Setting Up Live Chat Widget',
    category: 'Features',
    views: 650,
    helpful: 580,
    updatedAt: '2 weeks ago',
  },
];

export const dashboardMetrics = {
  totalTickets: 1247,
  openTickets: 342,
  avgResponseTime: '28m',
  customerSatisfaction: 94,
  resolvedToday: 23,
  pendingTickets: 89,
};
