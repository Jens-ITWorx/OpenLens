import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { ontologyApi } from '@/services/mockApi';
import {
  BookOpen,
  Search,
  Filter,
  Tag,
  Link as LinkIcon,
  Info,
  ChevronRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const OntologyPage = () => {
  const { data: concepts, isLoading } = useQuery({
    queryKey: ['ontology'],
    queryFn: ontologyApi.getAll
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
            <BookOpen size={16} />
            <span>Semantic Layer</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Ontology</h1>
          <p className="text-slate-500 max-w-2xl text-lg">
            The shared vocabulary of OpenLens. Standardized concepts for cross-municipality intelligence.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Search concepts, synonyms, or units..."
            className="pl-10 border-slate-200 rounded-xl focus-visible:ring-indigo-500"
          />
        </div>
        <Button variant="outline" className="rounded-xl border-slate-200 gap-2 font-bold">
          <Filter size={16} />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          [1, 2, 3].map(i => <div key={i} className="h-64 bg-white rounded-2xl border border-slate-100 animate-pulse" />)
        ) : (
          concepts?.map((concept) => (
            <div
              key={concept.id}
              className="group bg-white rounded-3xl border border-slate-200 p-8 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-100 text-[10px] font-bold uppercase">
                  {concept.domain}
                </Badge>
                <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <Info size={18} />
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-2">{concept.name}</h3>
              <p className="text-slate-500 text-sm line-clamp-3 mb-6 leading-relaxed">{concept.description}</p>

              <div className="space-y-4 mt-auto pt-6 border-t border-slate-50">
                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Synonyms</p>
                  <div className="flex flex-wrap gap-2">
                    {concept.synonyms.map((s, i) => (
                      <Badge key={i} variant="secondary" className="bg-slate-100 text-slate-600 border-none text-[10px] font-medium">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Units</p>
                    <p className="text-xs font-bold text-slate-700">{concept.units.join(', ')}</p>
                  </div>
                  <button className="flex items-center gap-1 text-indigo-600 font-bold text-xs hover:underline">
                    View Mappings <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}

        {/* Mocking more concepts for the UI */}
        {[
          { name: 'Energy Vulnerability', domain: 'energy', desc: 'The risk of households being unable to afford basic energy needs.' },
          { name: 'Mobility Pressure', domain: 'mobility', desc: 'The strain on transport infrastructure due to high volume or congestion.' },
          { name: 'Flood Risk', domain: 'climate', desc: 'The probability of flooding events based on geographic and climate data.' }
        ].map((c, i) => (
          <div
            key={i}
            className="group bg-white rounded-3xl border border-slate-200 p-8 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col opacity-60 grayscale hover:opacity-100 hover:grayscale-0"
          >
            <div className="flex justify-between items-start mb-6">
              <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200 text-[10px] font-bold uppercase">
                {c.domain}
              </Badge>
              <div className="p-2 bg-slate-50 rounded-xl">
                <LinkIcon size={18} className="text-slate-400" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">{c.name}</h3>
            <p className="text-slate-500 text-sm line-clamp-3 mb-6 leading-relaxed">{c.desc}</p>
            <div className="mt-auto pt-6 border-t border-slate-50">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Status</p>
              <Badge className="bg-slate-100 text-slate-500 border-none text-[10px] font-bold uppercase">Draft</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OntologyPage;