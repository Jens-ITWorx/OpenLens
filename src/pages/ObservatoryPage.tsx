import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { claimsApi, municipalitiesApi } from '@/services/mockApi';
import IntelligenceCard from '@/components/intelligence/IntelligenceCard';
import {
  Filter,
  LayoutGrid,
  List,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const ObservatoryPage = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const { data: claims, isLoading: claimsLoading } = useQuery({
    queryKey: ['claims'],
    queryFn: claimsApi.getAll
  });

  const { data: municipalities } = useQuery({
    queryKey: ['municipalities'],
    queryFn: municipalitiesApi.getAll
  });

  const getMunicipalityName = (id: string) => {
    return municipalities?.find(m => m.id === id)?.name || id;
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
            <TrendingUp size={16} />
            <span>Intelligence Feed</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Observatory</h1>
          <p className="text-slate-500 max-w-2xl text-lg">
            Real-time knowledge accumulation across Belgian municipalities. Validated claims, emerging risks, and strategic opportunities.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white border rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setView('grid')}
              className={cn("p-2 rounded-lg transition-all", view === 'grid' ? "bg-slate-100 text-indigo-600 shadow-inner" : "text-slate-400 hover:text-slate-600")}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setView('list')}
              className={cn("p-2 rounded-lg transition-all", view === 'list' ? "bg-slate-100 text-indigo-600 shadow-inner" : "text-slate-400 hover:text-slate-600")}
            >
              <List size={18} />
            </button>
          </div>
          <Button variant="outline" className="rounded-xl border-slate-200 shadow-sm gap-2 font-bold">
            <Filter size={16} />
            Filters
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Claims', value: claims?.length || 0, icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Critical Risks', value: 1, icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
          { label: 'Opportunities', value: 1, icon: Lightbulb, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Avg. Confidence', value: '82%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg, stat.color)}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Feed */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Latest Intelligence
            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] rounded-full font-bold uppercase">Live</span>
          </h2>
        </div>

        {claimsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-64 w-full rounded-2xl" />
              </div>
            ))}
          </div>
        ) : (
          <div className={cn(
            view === 'grid'
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          )}>
            {claims?.map((claim) => (
              <IntelligenceCard
                key={claim.id}
                id={claim.id}
                type="claim"
                title={claim.title}
                description={claim.description}
                municipality={getMunicipalityName(claim.municipalityId)}
                municipalityId={claim.municipalityId}
                domain={claim.domain}
                confidence={claim.confidence}
                evidenceCount={claim.observationIds.length}
                timestamp={claim.observationIds[0] ? '2024-02-01' : '2024-01-01'}
              />
            ))}

            {/* Mocking a Risk and Opportunity for the feed */}
            <IntelligenceCard
              id="rk-1"
              type="risk"
              title="Housing Shortage in Geel"
              description="Rapid population growth may lead to a shortage of affordable housing if infrastructure development doesn't keep pace."
              municipality="Geel"
              municipalityId="geel"
              domain="housing"
              confidence={70}
              timestamp="2024-02-10"
            />

            <IntelligenceCard
              id="op-1"
              type="opportunity"
              title="Economic Expansion Potential"
              description="Increased population provides a larger workforce and consumer base, attracting new retail and service investments."
              municipality="Geel"
              municipalityId="geel"
              domain="economy"
              confidence={75}
              timestamp="2024-02-12"
            />
          </div>
        )}
      </div>
    </div>
  );
};

import { cn } from '@/lib/utils';
import { ShieldCheck } from 'lucide-react';

export default ObservatoryPage;