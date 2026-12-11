import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Database,
  ShieldCheck,
  Briefcase,
  BookOpen,
  Settings,
  Search,
  Command,
  Info,
  Bell,
  User
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: LucideIcon, label: string, active: boolean }) => (
  <Link
    to={to}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
      active
        ? "bg-primary text-primary-foreground shadow-md"
        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
    )}
  >
    <Icon size={20} className={cn("transition-transform group-hover:scale-110", active ? "text-white" : "text-muted-foreground")} />
    <span className="font-medium">{label}</span>
  </Link>
);

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  const menuItems = [
    { to: '/', icon: LayoutDashboard, label: 'Observatory' },
    { to: '/municipalities', icon: Map, label: 'Municipalities' },
    { to: '/datasets', icon: Database, label: 'Datasets' },
    { to: '/claims', icon: ShieldCheck, label: 'Claims' },
    { to: '/cases', icon: Briefcase, label: 'Cases' },
    { to: '/ontology', icon: BookOpen, label: 'Ontology' },
  ];

  return (
    <div className="flex h-screen bg-slate-50/50 overflow-hidden font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white flex flex-col shadow-sm z-20">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-indigo-200 shadow-lg">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">OpenLens</h1>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1 font-semibold">Civic Intelligence OS</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.to}
              {...item}
              active={location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to))}
            />
          ))}
        </nav>

        <div className="p-4 border-t space-y-1">
          <SidebarItem to="/settings" icon={Settings} label="Settings" active={location.pathname === '/settings'} />
          <div className="mt-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
            <div className="flex items-center gap-2 text-indigo-700 mb-1">
              <Info size={14} />
              <span className="text-xs font-bold uppercase">Mock Mode</span>
            </div>
            <p className="text-[10px] text-indigo-600 leading-tight">
              Currently viewing simulated intelligence data for development.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 z-10 shadow-sm">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-indigo-600 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search municipalities, claims, evidence..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-full text-sm focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 transition-all outline-none border"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 bg-white border rounded text-[10px] text-muted-foreground font-mono">
                <Command size={10} /> K
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-muted-foreground hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold leading-none">Intelligence Officer</p>
                <p className="text-[10px] text-muted-foreground mt-1">OpenLens Admin</p>
              </div>
              <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <User size={20} className="text-slate-500" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;