import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { datasetsApi, evidenceApi } from '@/services/mockApi';
import {
  Database,
  ArrowLeft,
  ChevronRight,
  Table as TableIcon,
  BarChart3,
  ShieldCheck,
  AlertCircle,
  Download,
  ExternalLink,
  Clock,
  Tag,
  FileJson,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const DatasetProfilePage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: dataset, isLoading } = useQuery({
    queryKey: ['dataset', id],
    queryFn: () => datasetsApi.getById(id!),
    enabled: !!id
  });

  if (isLoading) return <div className="p-8">Loading dataset profile...</div>;
  if (!dataset) return <div className="p-8 text-center">Dataset not found.</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/datasets" className="p-2 hover:bg-white rounded-full border border-transparent hover:border-slate-200 transition-all text-slate-500">
          <ArrowLeft size={20} />
        </Link>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link to="/datasets" className="hover:text-indigo-600">Datasets</Link>
          <ChevronRight size={12} />
          <span className="text-slate-900">Profile: {dataset.name}</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100">
              <Database size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900">{dataset.name}</h1>
              <div className="flex items-center gap-3 mt-1">
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 text-[10px] font-bold uppercase">
                  {dataset.status}
                </Badge>
                <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                  <Clock size={12} /> Updated {new Date(dataset.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <p className="text-slate-600 max-w-2xl leading-relaxed">{dataset.description}</p>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Download size={16} /> Export Schema
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2">
            <ExternalLink size={16} /> Source Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Stats */}
        <div className="space-y-6">
          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b p-4">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Activity size={14} />
                Quality Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Completeness</span>
                  <span className="text-indigo-600">98.2%</span>
                </div>
                <Progress value={98.2} className="h-1.5 bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Validity</span>
                  <span className="text-indigo-600">94.5%</span>
                </div>
                <Progress value={94.5} className="h-1.5 bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Consistency</span>
                  <span className="text-indigo-600">89.0%</span>
                </div>
                <Progress value={89} className="h-1.5 bg-slate-100" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b p-4">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Tag size={14} />
                Metadata
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Source</p>
                <p className="text-sm font-bold text-slate-700">{dataset.source}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Format</p>
                <p className="text-sm font-bold text-slate-700">CSV / NIS-Standard</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">License</p>
                <p className="text-sm font-bold text-slate-700">Open Data Commons</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          <Tabs defaultValue="schema" className="space-y-6">
            <TabsList className="bg-white border p-1 rounded-xl shadow-sm h-auto">
              <TabsTrigger value="schema" className="rounded-lg px-6 py-2 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Schema & Types</TabsTrigger>
              <TabsTrigger value="lineage" className="rounded-lg px-6 py-2 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Lineage</TabsTrigger>
              <TabsTrigger value="preview" className="rounded-lg px-6 py-2 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Data Preview</TabsTrigger>
            </TabsList>

            <TabsContent value="schema" className="space-y-6 mt-0">
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Column Name</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ontology Mapping</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nulls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: 'gemeente_code', type: 'String (NIS)', mapping: 'Municipality ID', nulls: '0%' },
                      { name: 'inwoners_totaal', type: 'Integer', mapping: 'Population Count', nulls: '0.2%' },
                      { name: 'jaar', type: 'Integer (Year)', mapping: 'Temporal Dimension', nulls: '0%' },
                      { name: 'mannen', type: 'Integer', mapping: 'Male Population', nulls: '1.4%' },
                      { name: 'vrouwen', type: 'Integer', mapping: 'Female Population', nulls: '1.4%' },
                    ].map((col, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs font-bold text-slate-700">{col.name}</td>
                        <td className="px-6 py-4 text-xs text-slate-500">{col.type}</td>
                        <td className="px-6 py-4">
                          <Badge variant="secondary" className="bg-indigo-50 text-indigo-600 border-none text-[10px] font-bold">
                            {col.mapping}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-xs font-medium text-slate-400">{col.nulls}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="lineage" className="mt-0">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                    <Database size={20} />
                  </div>
                  <div className="flex-1 h-0.5 bg-slate-100"></div>
                  <div className="w-10 h-10 bg-white border-2 border-indigo-600 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Activity size={20} />
                  </div>
                  <div className="flex-1 h-0.5 bg-slate-100"></div>
                  <div className="w-10 h-10 bg-white border-2 border-slate-200 text-slate-400 rounded-xl flex items-center justify-center">
                    <ShieldCheck size={20} />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900">Raw Ingestion</p>
                    <p className="text-[10px] text-slate-400 uppercase">Jan 15, 2024</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900">Profiling & Mapping</p>
                    <p className="text-[10px] text-slate-400 uppercase">Jan 16, 2024</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900">Intelligence Generation</p>
                    <p className="text-[10px] text-slate-400 uppercase">Pending</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default DatasetProfilePage;