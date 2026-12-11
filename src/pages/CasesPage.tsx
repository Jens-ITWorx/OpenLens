import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { casesApi } from '@/services/mockApi';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  Clock,
  MapPin,
  ShieldCheck,
  Database,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const CasesPage = () => {
  const { data: cases, isLoading } = useQuery({
    queryKey: ['cases'],
    queryFn: casesApi.getAll
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
            <Briefcase size={16} />
            <span>Strategic Workspace</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Intelligence Cases</h1>
          <p className="text-slate-500 max-w-2xl text-lg">
            Collaborative dossiers for complex civic questions. Accumulate knowledge to drive policy decisions.
          </p>
        </div>

        <Button className="rounded-xl bg-indigo-600 hover:bg-indigo-700 gap-2 font-bold shadow-lg shadow-indigo-100 h-12 px-6">
          <Plus size={20} />
          New Case
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Search cases by title or question..."
            className="pl-10 border-slate-200 rounded-xl focus-visible:ring-indigo-500"
          />
        </div>
        <Button variant="outline" className="rounded-xl border-slate-200 gap-2 font-bold">
          <Filter size={16} />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isLoading ? (
          [1, 2].map(i => <div key={i} className="h-64 bg-white rounded-2xl border border-slate-100 animate-pulse" />)
        ) : (
          cases?.map((c) => (
            <Link
              key={c.id}
              to={`/cases/${c.id}`}
              className="group bg-white rounded-3xl border border-slate-200 p-8 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <Badge className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border-none",
                  c.status === 'open' ? "bg-emerald-500 text-white" : "bg-slate-400 text-white"
                )}>
                  {c.status}
                </Badge>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Clock size={12} />
                  Updated {new Date(c.updatedAt).toLocaleDateString()}
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">{c.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-2 mb-8 italic">"{c.question}"</p>

              <div className="mt-auto grid grid-cols-3 gap-4 pt-6 border-t border-slate-50">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    <MapPin size={10} />
                    Municipalities
                  </div>
                  <p className="text-sm font-bold text-slate-700">{c.municipalityIds.length}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    <ShieldCheck size={10} />
                    Claims
                  </div>
                  <p className="text-sm font-bold text-slate-700">{c.claimIds.length}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    <Database size={10} />
                    Evidence
                  </div>
                  <p className="text-sm font-bold text-slate-700">{c.evidenceIds.length}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end text-indigo-600 font-bold text-sm gap-1 group-hover:translate-x-1 transition-transform">
                Open Workspace <ChevronRight size={16} />
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};


export default CasesPage;