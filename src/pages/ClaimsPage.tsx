import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, ChevronRight, MapPin } from 'lucide-react';
import { claimsApi, municipalitiesApi } from '@/services/mockApi';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import ConfidenceBadge from '@/components/intelligence/ConfidenceBadge';
import { cn } from '@/lib/utils';
import type { Claim } from '@/types';

const statusStyles: Record<Claim['status'], string> = {
  validated: 'bg-emerald-500 text-white',
  disputed: 'bg-rose-500 text-white',
  hypothetical: 'bg-amber-500 text-white',
};

const ClaimsPage = () => {
  const [query, setQuery] = useState('');

  const { data: claims, isLoading } = useQuery({
    queryKey: ['claims'],
    queryFn: claimsApi.getAll,
  });

  const { data: municipalities } = useQuery({
    queryKey: ['municipalities'],
    queryFn: municipalitiesApi.getAll,
  });

  const municipalityName = (id: string) =>
    municipalities?.find((m) => m.id === id)?.name ?? id;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return claims ?? [];
    return (claims ?? []).filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.domain.toLowerCase().includes(q),
    );
  }, [claims, query]);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
          <ShieldCheck size={16} />
          <span>Evidence Layer</span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-900">Claims</h1>
        <p className="text-slate-500 max-w-2xl text-lg">
          Every claim is traceable to observations, evidence and source datasets, with an explicit confidence score.
        </p>
      </div>

      <div className="relative bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search claims by title, description or domain..."
          aria-label="Search claims"
          className="pl-10 border-slate-200 rounded-xl focus-visible:ring-indigo-500"
        />
      </div>

      <div className="space-y-4">
        {isLoading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="h-28 bg-white rounded-2xl border border-slate-100 animate-pulse" />
          ))
        ) : filtered.length === 0 ? (
          <p className="text-slate-500 text-center py-12">No claims match your search.</p>
        ) : (
          filtered.map((c) => (
            <Link
              key={c.id}
              to={`/claims/${c.id}`}
              className="group flex items-center gap-6 bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:border-indigo-200 transition-all"
            >
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border-none',
                      statusStyles[c.status],
                    )}
                  >
                    {c.status}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                    {c.domain}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-slate-400 font-semibold">
                    <MapPin size={12} />
                    {municipalityName(c.municipalityId)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {c.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2">{c.description}</p>
              </div>
              <ConfidenceBadge score={c.confidence} />
              <ChevronRight className="text-slate-300 group-hover:text-indigo-600" size={20} />
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default ClaimsPage;
