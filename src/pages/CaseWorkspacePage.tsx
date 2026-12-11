import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { casesApi, claimsApi, municipalitiesApi, evidenceApi } from '@/services/mockApi';
import {
  Briefcase,
  ArrowLeft,
  ChevronRight,
  FileText,
  ShieldCheck,
  Database,
  MapPin,
  Download,
  Share2,
  MessageSquare,
  Info,
  Layers,
  AlertTriangle,
  Lightbulb,
  BookOpen
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import IntelligenceCard from '@/components/intelligence/IntelligenceCard';

const CaseWorkspacePage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: caseData, isLoading: caseLoading } = useQuery({
    queryKey: ['case', id],
    queryFn: () => casesApi.getById(id!),
    enabled: !!id
  });

  const { data: claims } = useQuery({
    queryKey: ['case-claims', caseData?.claimIds],
    queryFn: () => Promise.all(caseData!.claimIds.map(id => claimsApi.getById(id))),
    enabled: !!caseData
  });

  const { data: municipalities } = useQuery({
    queryKey: ['case-municipalities', caseData?.municipalityIds],
    queryFn: () => Promise.all(caseData!.municipalityIds.map(id => municipalitiesApi.getById(id))),
    enabled: !!caseData
  });

  if (caseLoading) return <div className="p-8">Loading workspace...</div>;
  if (!caseData) return <div className="p-8 text-center">Case not found.</div>;

  const generateMarkdown = () => {
    const md = `# ${caseData.title}\n\n## Question\n${caseData.question}\n\n## Findings\n${claims?.map(c => `- ${c?.title}: ${c?.description}`).join('\n')}`;
    console.log(md);
    alert('Markdown generated in console!');
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left Sidebar: Case Outline */}
      <aside className="w-72 border-r bg-white flex flex-col shrink-0 overflow-y-auto">
        <div className="p-6 border-b">
          <Link to="/cases" className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-indigo-600 mb-4">
            <ArrowLeft size={14} /> Back to Cases
          </Link>
          <h2 className="text-xl font-black text-slate-900 leading-tight">{caseData.title}</h2>
        </div>

        <div className="p-4 space-y-6">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Scope</p>
            <div className="space-y-1">
              {municipalities?.map(m => (
                <div key={m?.id} className="flex items-center gap-2 p-2 hover:bg-slate-50 rounded-lg text-sm font-medium text-slate-700">
                  <MapPin size={14} className="text-indigo-500" />
                  {m?.name}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Knowledge Objects</p>
            <div className="space-y-1">
              <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg text-sm font-medium text-slate-700">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-indigo-500" />
                  Claims
                </div>
                <Badge variant="secondary" className="text-[10px] h-4 px-1">{caseData.claimIds.length}</Badge>
              </div>
              <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg text-sm font-medium text-slate-700">
                <div className="flex items-center gap-2">
                  <Database size={14} className="text-indigo-500" />
                  Evidence
                </div>
                <Badge variant="secondary" className="text-[10px] h-4 px-1">{caseData.evidenceIds.length}</Badge>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-50/30">
        {/* Workspace Header */}
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 shrink-0">
          <Tabs defaultValue="overview" className="h-full">
            <TabsList className="bg-transparent border-none h-full p-0 gap-6">
              <TabsTrigger value="overview" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent data-[state=active]:text-indigo-600 font-bold px-0">Overview</TabsTrigger>
              <TabsTrigger value="narrative" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent data-[state=active]:text-indigo-600 font-bold px-0">Narrative</TabsTrigger>
              <TabsTrigger value="export" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent data-[state=active]:text-indigo-600 font-bold px-0">Export</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Share2 size={18} /></button>
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><MessageSquare size={18} /></button>
            <Button onClick={generateMarkdown} className="bg-indigo-600 hover:bg-indigo-700 gap-2 font-bold rounded-xl h-9">
              <Download size={16} /> Export MD
            </Button>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsContent value="overview" className="space-y-8 mt-0">
              <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest">
                  <BookOpen size={14} />
                  Research Question
                </div>
                <h1 className="text-3xl font-black text-slate-900 italic">"{caseData.question}"</h1>
              </section>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section className="space-y-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="text-indigo-600" />
                    Key Findings (Claims)
                  </h2>
                  <div className="space-y-4">
                    {claims?.map(claim => claim && (
                      <IntelligenceCard
                        key={claim.id}
                        id={claim.id}
                        type="claim"
                        title={claim.title}
                        description={claim.description}
                        municipality={municipalities?.find(m => m?.id === claim.municipalityId)?.name || ''}
                        municipalityId={claim.municipalityId}
                        domain={claim.domain}
                        confidence={claim.confidence}
                        timestamp="2024-02-10"
                      />
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Layers className="text-indigo-600" />
                    Strategic Implications
                  </h2>
                  <div className="grid grid-cols-1 gap-4">
                    <Card className="border-rose-100 bg-rose-50/50 rounded-2xl">
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-bold text-rose-700 flex items-center gap-2 uppercase tracking-wider">
                          <AlertTriangle size={14} /> Risk Identified
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-sm font-bold text-slate-900">Housing Shortage Risk</p>
                        <p className="text-xs text-slate-600 mt-1">High probability (70%) of housing shortage in Geel by 2028 based on current growth trends.</p>
                      </CardContent>
                    </Card>
                    <Card className="border-amber-100 bg-amber-50/50 rounded-2xl">
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-bold text-amber-700 flex items-center gap-2 uppercase tracking-wider">
                          <Lightbulb size={14} /> Opportunity Identified
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-sm font-bold text-slate-900">Economic Expansion</p>
                        <p className="text-xs text-slate-600 mt-1">Potential for 15% increase in local retail revenue if infrastructure supports the new population.</p>
                      </CardContent>
                    </Card>
                  </div>
                </section>
              </div>
            </TabsContent>

            <TabsContent value="narrative" className="mt-0">
              <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-sm max-w-3xl mx-auto space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-black text-slate-900">Executive Summary</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    The analysis of Geel's urban expansion strategy reveals a critical tension between rapid population growth and existing infrastructure capacity. Our validated claim indicates that Geel is growing at a rate of 8.4%, significantly higher than its regional peers.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">Key Evidence</h3>
                  <p className="text-slate-600 leading-relaxed">
                    This conclusion is supported by Statbel population data (2020-2025) and corroborated by emerging energy consumption patterns from Fluvius. The confidence level for this finding is high (82%), though we assume linear growth patterns will continue.
                  </p>
                </div>

                <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 space-y-2">
                  <p className="text-xs font-bold text-indigo-700 uppercase tracking-widest">Recommendation</p>
                  <p className="text-sm font-bold text-indigo-900">
                    Initiate a "Housing Capacity Audit" for the 2440 postal zone to mitigate the identified shortage risk.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Right Inspector: Object Detail */}
      <aside className="w-80 border-l bg-white flex flex-col shrink-0 overflow-y-auto">
        <div className="p-6 border-b">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Inspector</p>
          <h3 className="text-sm font-bold text-slate-900">Selected Object</h3>
        </div>
        <div className="p-6 flex flex-col items-center justify-center text-center h-full space-y-4">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 border border-slate-100">
            <Info size={32} />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-slate-900">No object selected</p>
            <p className="text-xs text-slate-500">Click on a claim, risk, or evidence item to view detailed explainability.</p>
          </div>
        </div>
      </aside>
    </div>
  );
};


export default CaseWorkspacePage;