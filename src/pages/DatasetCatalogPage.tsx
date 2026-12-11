import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { datasetsApi } from '@/services/mockApi';
import { Link } from 'react-router-dom';
import {
  Database,
  Plus,
  Search,
  Filter,
  Calendar,
  Tag,
  ExternalLink,
  CheckCircle2,
  Clock,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const DatasetCatalogPage = () => {
  const { data: datasets, isLoading } = useQuery({
    queryKey: ['datasets'],
    queryFn: datasetsApi.getAll
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
            <Database size={16} />
            <span>Knowledge Base</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Dataset Catalog</h1>
          <p className="text-slate-500 max-w-2xl text-lg">
            The foundation of OpenLens intelligence. Manage, profile, and map public data sources.
          </p>
        </div>

        <Link to="/datasets/upload">
          <Button className="rounded-xl bg-indigo-600 hover:bg-indigo-700 gap-2 font-bold shadow-lg shadow-indigo-100 h-12 px-6">
            <Plus size={20} />
            Upload Dataset
          </Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Search datasets by name, source, or description..."
            className="pl-10 border-slate-200 rounded-xl focus-visible:ring-indigo-500"
          />
        </div>
        <Button variant="outline" className="rounded-xl border-slate-200 gap-2 font-bold">
          <Filter size={16} />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
          [1, 2, 3].map(i => <div key={i} className="h-32 bg-white rounded-2xl border border-slate-100 animate-pulse" />)
        ) : (
          datasets?.map((dataset) => (
            <div
              key={dataset.id}
              className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md hover:border-indigo-200 transition-all flex flex-col md:flex-row md:items-center gap-6"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors shrink-0 border border-slate-100">
                <FileText size={28} />
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-black text-slate-900">{dataset.name}</h3>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 text-[10px] font-bold uppercase">
                    {dataset.status}
                  </Badge>
                </div>
                <p className="text-sm text-slate-500 line-clamp-1">{dataset.description}</p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-tight">
                    <Tag size={12} className="text-indigo-400" />
                    {dataset.source}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-tight">
                    <Clock size={12} className="text-indigo-400" />
                    Updated {new Date(dataset.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link to={`/datasets/${dataset.id}/profile`}>
                  <Button variant="outline" className="rounded-xl border-slate-200 font-bold text-xs h-10">
                    View Profile
                  </Button>
                </Link>
                <Button variant="ghost" className="rounded-xl text-slate-400 hover:text-indigo-600 h-10 w-10 p-0">
                  <ExternalLink size={18} />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DatasetCatalogPage;