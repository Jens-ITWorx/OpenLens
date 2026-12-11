import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Plus,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Zap,
  MapPin,
  Clock,
  Database,
} from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ConfidenceBadge from './ConfidenceBadge';
import { cn } from '@/lib/utils';

interface IntelligenceCardProps {
  type: 'observation' | 'claim' | 'risk' | 'opportunity';
  title: string;
  description: string;
  municipality: string;
  domain: string;
  confidence?: number;
  evidenceCount?: number;
  timestamp: string;
  id: string;
  municipalityId: string;
}

const IntelligenceCard = ({
  type,
  title,
  description,
  municipality,
  domain,
  confidence,
  evidenceCount,
  timestamp,
  id,
  municipalityId
}: IntelligenceCardProps) => {
  const typeConfig = {
    observation: { icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50', label: 'Observation' },
    claim: { icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50', label: 'Claim' },
    risk: { icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', label: 'Risk' },
    opportunity: { icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', label: 'Opportunity' }
  };

  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-slate-200 overflow-hidden bg-white rounded-2xl">
      <CardHeader className="p-5 pb-3">
        <div className="flex justify-between items-start mb-3">
          <div className={cn("flex items-center gap-2 px-2.5 py-1 rounded-full border", config.bg, config.color.replace('text-', 'border-'))}>
            <Icon size={14} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{config.label}</span>
          </div>
          {confidence !== undefined && <ConfidenceBadge score={confidence} size="sm" />}
        </div>
        <h3 className="text-lg font-bold leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">
          {title}
        </h3>
      </CardHeader>

      <CardContent className="p-5 pt-0 space-y-4">
        <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
            <MapPin size={12} />
            <span className="font-medium">{municipality}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
            <Badge variant="outline" className="text-[10px] h-4 px-1 uppercase font-bold border-slate-300">{domain}</Badge>
          </div>
          {evidenceCount !== undefined && (
            <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
              <Database size={12} />
              <span className="font-medium">{evidenceCount} Evidence</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex items-center justify-between border-t border-slate-50 mt-2 bg-slate-50/30">
        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
          <Clock size={10} />
          {new Date(timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={type === 'claim' ? `/claims/${id}` : `/municipalities/${municipalityId}`}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all"
            title="View Details"
          >
            <ExternalLink size={16} />
          </Link>
          <button
            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-all"
            title="Add to Case"
          >
            <Plus size={16} />
          </button>
          <Link
            to={type === 'claim' ? `/claims/${id}` : `/municipalities/${municipalityId}`}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:border-indigo-200 hover:text-indigo-600 hover:shadow-sm transition-all"
          >
            Open <ArrowRight size={14} />
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
};

export default IntelligenceCard;