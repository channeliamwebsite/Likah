import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Layers,
  Image as ImageIcon,
  BookOpen,
  Inbox,
  MessageSquareQuote,
  Settings,
  LogOut,
  ArrowUpRight,
} from 'lucide-react';
import { LikahLogo } from './LikahLogo';
import { useAuth } from '../hooks/useAuth';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Services', to: '/admin/services', icon: Layers },
  { label: 'Gallery', to: '/admin/gallery', icon: ImageIcon },
  { label: 'Journal', to: '/admin/journal', icon: BookOpen },
  { label: 'Enquiries', to: '/admin/enquiries', icon: Inbox },
  { label: 'Testimonials', to: '/admin/testimonials', icon: MessageSquareQuote },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

interface AdminSidebarProps {
  onNavigate?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ onNavigate }) => {
  const location = useLocation();
  const { user, signOut } = useAuth();

  return (
    <aside className="w-64 shrink-0 bg-[#252522] text-[#F7F5F0] flex flex-col justify-between min-h-full">
      <div>
        <div className="px-6 py-7 border-b border-white/10 space-y-2">
          <Link to="/" className="inline-block text-[#F7F5F0]">
            <LikahLogo height={18} />
          </Link>
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#A99B89]">
            Studio CMS
          </p>
        </div>

        <nav aria-label="Admin Navigation" className="p-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-[#F7F5F0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0 text-[#A58B6B]" />
                <span className="whitespace-nowrap">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10 space-y-3">
        <Link
          to="/"
          className="flex items-center justify-between px-4 py-2.5 text-xs tracking-[0.12em] uppercase text-[#A99B89] hover:text-white transition-colors"
        >
          <span>View Public Site</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>

        {user && (
          <div className="px-4 py-2 text-xs text-[#F7F5F0]/60 truncate">
            {user.email}
          </div>
        )}

        <button
          type="button"
          onClick={() => void signOut()}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-xs tracking-[0.12em] uppercase text-[#F7F5F0]/75 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-[#A58B6B]" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
