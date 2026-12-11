import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { municipalitiesApi, claimsApi } from '@/services/mockApi';
import { Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Users,
  ShieldCheck,
  AlertTriangle,
  Zap,
  ArrowUpRight,
  ChevronRight,
  Filter
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ConfidenceBadge from '@/components/intelligence/ConfidenceBadge';

const MunicipalitiesPage = () => {
  const [search, setSearch] = useState('');

  const { data: municipalities, isLoading } = useQuery({
    queryKey: ['municipalities'],
    queryFn: municipalitiesApi.getAll
  });

  const { data: claims } = useQuery({
    queryKey: ['claims'],
    queryFn: claimsApi.getAll
  });

  const filteredMunicipalities = municipalities?.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.province.toLowerCase().includes(search.toLowerCase())
  );

  const getMunicipalityClaims = (id: string) => {
    return claims?.filter(c => c.municipalityId === id) || [];
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
            <MapPin size={16} />
            <span>Regional Intelligence</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Municipalities</h1>
          <p className="text-slate-500 max-w-2xl text-lg">
            Explore the digital twins of Belgian municipalities. Access localized observations and validated claims.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Search by name or province..."
            className="pl-10 border-slate-200 rounded-xl focus-visible:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="rounded-xl border-slate-200 gap-2 font-bold flex-1 sm:flex-none">
            <Filter size={16} />
            Filters
          </Button>
          <Button className="rounded-xl bg-indigo-600 hover:bg-indigo-700 gap-2 font-bold flex-1 sm:flex-none shadow-lg shadow-indigo-100">
            Compare
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          [1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-64 bg-white rounded-2xl border border-slate-100 animate-pulse" />
          ))
        ) : (
          filteredMunicipalities?.map((m) => {
            const mClaims = getMunicipalityClaims(m.id);
            const avgConfidence = mClaims.length > 0
              ? Math.round(mClaims.reduce((acc, c) => acc + c.confidence, 0) / mClaims.length)
              : null;

            return (
              <Link
                key={m.id}
                to={`/municipalities/${m.id}`}
                className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{m.name}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">{m.province}, {m.region}</p>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                      <Users size={10} />
                      Population
                    </div>
                    <p className="text-sm font-bold text-slate-700">{m.population.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                      <ShieldCheck size={10} />
                      Active Claims
                    </div>
                    <p className="text-sm font-bold text-slate-700">{mClaims.length}</p>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-50 space-y-3">
                  {avgConfidence && (
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Avg. Confidence</span>
                      <ConfidenceBadge score={avgConfidence} size="sm" />
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {m.id === 'geel' && (
                      <>
                        <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-100 text-[10px] font-bold gap-1">
                          <AlertTriangle size={10} /> Housing Risk
                        </Badge>
                        <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-100 text-[10px] font-bold gap-1">
                          <Zap size={10} /> Econ. Opportunity
                        </Badge>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MunicipalitiesPage;