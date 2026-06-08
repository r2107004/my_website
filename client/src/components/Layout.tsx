import { ReactNode } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { LayoutDashboard, Ticket, MessageSquare, BookOpen, MessageCircle, ExternalLink, Github } from 'lucide-react';

/**
 * Layout Component - TicketStream
 * Design: Modern SaaS Minimalism with Depth
 * - Persistent left sidebar with navigation
 * - Logo and branding at top
 * - Active route highlighting with sky blue accent
 * - Footer with API docs and GitHub links
 */

interface NavItem {
  label: string;
  icon: ReactNode;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '/' },
  { label: 'Tickets', icon: <Ticket className="w-5 h-5" />, href: '/tickets' },
  { label: 'Conversation', icon: <MessageSquare className="w-5 h-5" />, href: '/conversation' },
  { label: 'Live Chat', icon: <MessageCircle className="w-5 h-5" />, href: '/live-chat' },
  { label: 'Knowledge Base', icon: <BookOpen className="w-5 h-5" />, href: '/knowledge-base' },
];

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location, navigate] = useLocation();

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden md:flex md:w-64 flex-col bg-white border-r border-border">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
              <Ticket className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">TicketStream</h1>
              <p className="text-xs text-muted-foreground">Helpdesk SaaS</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => {
            const isActive = location === item.href;
            return (
              <button
                key={item.href}
                onClick={() => navigate(item.href)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-50 text-primary border-l-4 border-primary'
                    : 'text-muted-foreground hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-3">
          <Separator />
          <a
            href="#"
            className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-gray-50"
          >
            <ExternalLink className="w-4 h-4" />
            API Docs
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-gray-50"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <div className="pt-2 px-4 text-xs text-muted-foreground">
            <p>v1.0.0</p>
            <p>© 2026 TicketStream</p>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-border z-50 flex items-center px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
            <Ticket className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="font-bold text-foreground">TicketStream</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden pt-16 md:pt-0">
        {children}
      </div>
    </div>
  );
}
