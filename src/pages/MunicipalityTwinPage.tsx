import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { municipalitiesApi, claimsApi, intelligenceApi } from '@/services/mockApi';
import {
  MapPin,
  Users,
  Zap,
  Car,
  Cloud,
  ShieldCheck,
  Database,
  Briefcase,
  ChevronRight,
  ArrowLeft,
  Info,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Layers
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ConfidenceBadge from '@/components/intelligence/ConfidenceBadge';
import IntelligenceCard from '@/components/intelligence/IntelligenceCard';
import MunicipalityChart from '@/components/intelligence/MunicipalityChart';
import { cn } from '@/lib/utils';

interface DomainCardProps {
  title: string;
  icon: LucideIcon;
  value: string | number;
  unit?: string;
  trend?: string;
  color: string;
}

const DomainCard = ({ title, icon: Icon, value, unit, trend, color }: DomainCardProps) => (
  <Card className="border-slate-200 shadow-sm hover:shadow-md transition-all rounded-2xl overflow-hidden">
    <CardContent className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon size={24} className="text-white" />
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg text-xs font-bold">
            <TrendingUp size={12} />
            {trend}
          </div>
        )}
      </div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-black text-slate-900">{value}</span>
        <span className="text-sm font-bold text-slate-500">{unit}</span>
      </div>
    </CardContent>
  </Card>
);

const MunicipalityTwinPage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: municipality, isLoading: mLoading } = useQuery({
    queryKey: ['municipality', id],
    queryFn: () => municipalitiesApi.getById(id!),
    enabled: !!id
  });

  const { data: claims } = useQuery({
    queryKey: ['claims', id],
    queryFn: () => claimsApi.getByMunicipality(id!),
    enabled: !!id
  });

  const { data: risks } = useQuery({
    queryKey: ['risks', id],
    queryFn: () => intelligenceApi.getRisksByMunicipality(id!),
    enabled: !!id
  });

  const { data: opportunities } = useQuery({
    queryKey: ['opportunities', id],
    queryFn: () => intelligenceApi.getOpportunitiesByMunicipality(id!),
    enabled: !!id
  });

  if (mLoading) return <div className="p-8">Loading digital twin...</div>;
  if (!municipality) return <div className="p-8 text-center">Municipality not found.</div>;

  const popData = [
    { name: '2020', value: 39800 },
    { name: '2021', value: 40100 },
    { name: '2022', value: 40500 },
    { name: '2023', value: 40850 },
    { name: '2024', value: 41146 },
  ];

  const energyData = [
    { name: 'Jan', value: 420 },
    { name: 'Feb', value: 380 },
    { name: 'Mar', value: 310 },
    { name: 'Apr', value: 240 },
    { name: 'May', value: 180 },
    { name: 'Jun', value: 150 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Breadcrumbs & Back */}
      <div className="flex items-center gap-4">
        <Link to="/municipalities" className="p-2 hover:bg-white rounded-full border border-transparent hover:border-slate-200 transition-all text-slate-500">
          <ArrowLeft size={20} />
        </Link>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link to="/municipalities" className="hover:text-indigo-600">Municipalities</Link>
          <ChevronRight size={12} />
          <span className="text-slate-900">{municipality.name}</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-6 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 opacity-50 blur-3xl"></div>

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-5xl font-black tracking-tight text-slate-900">{municipality.name}</h1>
            <Badge className="bg-indigo-600 text-white border-none px-3 py-1 rounded-full text-xs font-bold">Digital Twin</Badge>
          </div>

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-slate-500">
              <MapPin size={18} className="text-indigo-500" />
              <span className="font-bold">{municipality.province}, {municipality.region}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <Users size={18} className="text-indigo-500" />
              <span className="font-bold">{municipality.population.toLocaleString()} Inhabitants</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <Database size={18} className="text-indigo-500" />
              <span className="font-bold">{claims?.length || 0} Active Claims</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex gap-3">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
            Generate Report
          </button>
          <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all">
            Add to Case
          </button>
        </div>
      </div>

      {/* Domain Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DomainCard
          title="Population"
          icon={Users}
          value="+8.4"
          unit="%"
          trend="High Growth"
          color="bg-blue-500"
        />
        <DomainCard
          title="Energy"
          icon={Zap}
          value="3.2"
          unit="MWh/hh"
          trend="Stable"
          color="bg-amber-500"
        />
        <DomainCard
          title="Mobility"
          icon={Car}
          value="1.4"
          unit="cars/hh"
          trend="Increasing"
          color="bg-indigo-500"
        />
        <DomainCard
          title="Climate"
          icon={Cloud}
          value="Low"
          unit="Flood Risk"
          color="bg-emerald-500"
        />
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="bg-white border p-1 rounded-2xl shadow-sm h-auto flex-wrap justify-start">
          <TabsTrigger value="overview" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Overview</TabsTrigger>
          <TabsTrigger value="claims" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Claims ({claims?.length})</TabsTrigger>
          <TabsTrigger value="risks" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Risks & Opps</TabsTrigger>
          <TabsTrigger value="evidence" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Evidence</TabsTrigger>
          <TabsTrigger value="cases" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Cases</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Intelligence Summary & Charts */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-slate-200 shadow-sm rounded-2xl p-6 bg-white">
                  <MunicipalityChart title="Population Trend" data={popData} color="#3b82f6" />
                </Card>
                <Card className="border-slate-200 shadow-sm rounded-2xl p-6 bg-white">
                  <MunicipalityChart title="Energy Consumption (Monthly)" data={energyData} type="bar" color="#f59e0b" />
                </Card>
              </div>

              <section className="space-y-4">
                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="text-indigo-600" />
                  Key Intelligence
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {claims?.map(claim => (
                    <IntelligenceCard
                      key={claim.id}
                      id={claim.id}
                      type="claim"
                      title={claim.title}
                      description={claim.description}
                      municipality={municipality.name}
                      municipalityId={municipality.id}
                      domain={claim.domain}
                      confidence={claim.confidence}
                      evidenceCount={claim.observationIds.length}
                      timestamp="2024-02-01"
                    />
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="text-rose-600" />
                  Risks & Opportunities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {risks?.map(risk => (
                    <IntelligenceCard
                      key={risk.id}
                      id={risk.id}
                      type="risk"
                      title={risk.title}
                      description={risk.description}
                      municipality={municipality.name}
                      municipalityId={municipality.id}
                      domain="housing"
                      confidence={Math.round(risk.probability * 100)}
                      timestamp="2024-02-10"
                    />
                  ))}
                  {opportunities?.map(opp => (
                    <IntelligenceCard
                      key={opp.id}
                      id={opp.id}
                      type="opportunity"
                      title={opp.title}
                      description={opp.description}
                      municipality={municipality.name}
                      municipalityId={municipality.id}
                      domain="economy"
                      confidence={Math.round(opp.potential * 100)}
                      timestamp="2024-02-12"
                    />
                  ))}
                </div>
              </section>
            </div>

            {/* Right: Context & Map */}
            <div className="space-y-8">
              <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-slate-50 border-b p-4">
                  <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <MapPin size={14} />
                    Geographic Context
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-64 bg-slate-100 flex items-center justify-center relative">
                    <div className="text-center p-6 relative z-10">
                      <MapPin size={32} className="text-indigo-600 mx-auto mb-2" />
                      <p className="text-xs font-bold text-slate-500 uppercase">Map Placeholder</p>
                      <p className="text-[10px] text-slate-400 mt-1">Coordinates: {municipality.coordinates.join(', ')}</p>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Postal Codes</span>
                      <span className="font-bold">{municipality.postalCodes.join(', ')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Region</span>
                      <span className="font-bold">{municipality.region}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm rounded-2xl bg-indigo-900 text-white">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2 text-indigo-300">
                    <Info size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">Intelligence Note</span>
                  </div>
                  <p className="text-sm leading-relaxed text-indigo-100">
                    {municipality.name} is currently flagged for "Accelerated Growth". This status triggers automated monitoring of housing permits and energy grid capacity.
                  </p>
                  <button className="w-full py-2 bg-indigo-800 hover:bg-indigo-700 rounded-lg text-xs font-bold transition-colors">
                    View Monitoring Plan
                  </button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="claims">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {claims?.map(claim => (
              <IntelligenceCard
                key={claim.id}
                id={claim.id}
                type="claim"
                title={claim.title}
                description={claim.description}
                municipality={municipality.name}
                municipalityId={municipality.id}
                domain={claim.domain}
                confidence={claim.confidence}
                evidenceCount={claim.observationIds.length}
                timestamp="2024-02-01"
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MunicipalityTwinPage;