import React from 'react';
import {
  Settings,
  User,
  Shield,
  Bell,
  Database,
  Globe,
  ChevronRight,
  LogOut
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface SettingsItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

const SettingsItem = ({ icon: Icon, title, description, action }: SettingsItemProps) => (
  <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all group cursor-pointer">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-all">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </div>
    {action || <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-400 transition-all" />}
  </div>
);

const SettingsPage = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
          <Settings size={16} />
          <span>System Configuration</span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-900">Settings</h1>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900">Account & Profile</h2>
          <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden">
            <CardContent className="p-2">
              <SettingsItem
                icon={User}
                title="Intelligence Officer Profile"
                description="Manage your personal information and credentials."
              />
              <SettingsItem
                icon={Shield}
                title="Security & Access"
                description="Two-factor authentication and session management."
              />
              <SettingsItem
                icon={Bell}
                title="Notification Preferences"
                description="Configure alerts for new claims and risk thresholds."
              />
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900">Workspace Configuration</h2>
          <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden">
            <CardContent className="p-2">
              <SettingsItem
                icon={Database}
                title="Mock Data Mode"
                description="Toggle between simulated and live production data."
                action={<Switch checked={true} />}
              />
              <SettingsItem
                icon={Globe}
                title="Regional Scope"
                description="Current focus: Belgium (Vlaanderen, Wallonië, Brussel)."
              />
              <SettingsItem
                icon={Shield}
                title="Confidence Thresholds"
                description="Set minimum confidence for automated claim generation."
              />
            </CardContent>
          </Card>
        </section>

        <div className="pt-4">
          <Button variant="outline" className="w-full h-12 rounded-2xl border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-bold gap-2">
            <LogOut size={18} />
            Sign Out of OpenLens
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;