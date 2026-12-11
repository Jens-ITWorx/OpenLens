import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { claimsApi, municipalitiesApi, observationsApi, evidenceApi, datasetsApi } from '@/services/mockApi';
import {
  ShieldCheck,
  ArrowLeft,
  ChevronRight,
  Database,
  FileText,
  Info,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  History,
  Layers,
  TrendingUp,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ConfidenceBadge from '@/components/intelligence/ConfidenceBadge';
import { Progress } from '@/components/ui/progress';

interface LineageStepProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description?: string;
  status?: 'active' | 'inactive';
  isLast?: boolean;
}

const LineageStep = ({ icon: Icon, title, subtitle, description, status, isLast }: LineageStepProps) => (
  <div className="relative flex gap-6 pb-8">
    {!isLast && <div className="absolute left-6 top-10 bottom-0 w-0.5 bg-slate-200"></div>}
    <div className={cn(
      "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 z-10 shadow-sm border",
      status === 'active' ? "bg-indigo-600 text-white border-indigo-400" : "bg-white text-slate-400 border-slate-200"
    )}>
      <Icon size={24} />
    </div>
    <div className="space-y-1 pt-1">
      <div className="flex items-center gap-2">
        <h4 className={cn("font-bold", status === 'active' ? "text-slate-900" : "text-slate-500")}>{title}</h4>
        {status === 'active' && <Badge variant="outline" className="text-[10px] h-4 px-1 bg-indigo-50 text-indigo-600 border-indigo-100">Current</Badge>}
      </div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{subtitle}</p>
      {description && <p className="text-sm text-slate-600 mt-2 max-w-xl leading-relaxed">{description}</p>}
    </div>
  </div>
);

const ClaimDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: claim, isLoading: claimLoading } = useQuery({
    queryKey: ['claim', id],
    queryFn: () => claimsApi.getById(id!),
    enabled: !!id
  });

  const { data: municipality } = useQuery({
    queryKey: ['municipality', claim?.municipalityId],
    queryFn: () => municipalitiesApi.getById(claim!.municipalityId),
    enabled: !!claim
  });

  const { data: observations } = useQuery({
    queryKey: ['observations', claim?.observationIds],
    queryFn: () => observationsApi.getByIds(claim!.observationIds),
    enabled: !!claim
  });

  const evidenceIds = observations?.flatMap(o => o.evidenceIds) || [];
  const { data: evidence } = useQuery({
    queryKey: ['evidence', evidenceIds],
    queryFn: () => evidenceApi.getByIds(evidenceIds),
    enabled: evidenceIds.length > 0
  });

  const datasetIds = evidence?.map(e => e.datasetId) || [];
  const { data: datasets } = useQuery({
    queryKey: ['datasets', datasetIds],
    queryFn: () => Promise.all(datasetIds.map(id => datasetsApi.getById(id))),
    enabled: datasetIds.length > 0
  });

  if (claimLoading) return <div className="p-8">Loading claim details...</div>;
  if (!claim) return <div className="p-8 text-center">Claim not found.</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to={municipality ? `/municipalities/${municipality.id}` : '/claims'} className="p-2 hover:bg-white rounded-full border border-transparent hover:border-slate-200 transition-all text-slate-500">
          <ArrowLeft size={20} />
        </Link>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link to="/claims" className="hover:text-indigo-600">Claims</Link>
          <ChevronRight size={12} />
          <span className="text-slate-900">Claim Detail</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Claim Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100">
                <ShieldCheck size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Validated Claim</span>
              </div>
              <ConfidenceBadge score={claim.confidence} size="lg" />
            </div>

            <h1 className="text-4xl font-black tracking-tight text-slate-900 leading-tight">
              {claim.title}
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed">
              {claim.description}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                <MapPin size={16} className="text-indigo-600" />
                <span className="text-sm font-bold">{municipality?.name}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                <Badge variant="outline" className="uppercase font-bold text-[10px]">{claim.domain}</Badge>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                <History size={16} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-500">Last validated: Feb 10, 2024</span>
              </div>
            </div>
          </div>

          {/* Lineage Path */}
          <section className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <Layers className="text-indigo-600" />
              Knowledge Lineage
            </h2>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <LineageStep
                icon={ShieldCheck}
                title={claim.title}
                subtitle="Claim"
                description="The interpretative conclusion derived from observations."
                status="active"
              />

              {observations?.map((obs, i) => (
                <LineageStep
                  key={obs.id}
                  icon={FileText}
                  title={obs.title}
                  subtitle="Observation"
                  description={obs.description}
                />
              ))}

              {evidence?.map((ev, i) => (
                <LineageStep
                  key={ev.id}
                  icon={Database}
                  title={`${ev.title}: ${ev.value}${ev.unit || ''}`}
                  subtitle="Evidence"
                  description={`Extracted from ${datasets?.find(d => d?.id === ev.datasetId)?.name || 'Dataset'}.`}
                />
              ))}

              <LineageStep
                icon={ExternalLink}
                title="Statbel / Fluvius"
                subtitle="Source"
                description="Primary data providers for Belgian municipal statistics."
                isLast={true}
              />
            </div>
          </section>
        </div>

        {/* Right: Confidence & Limitations */}
        <div className="space-y-8">
          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b p-4">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <TrendingUp size={14} />
                Confidence Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Data Quality</span>
                  <span className="text-indigo-600">{claim.confidenceBreakdown.dataQuality}%</span>
                </div>
                <Progress value={claim.confidenceBreakdown.dataQuality} className="h-2 bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Methodology</span>
                  <span className="text-indigo-600">{claim.confidenceBreakdown.methodology}%</span>
                </div>
                <Progress value={claim.confidenceBreakdown.methodology} className="h-2 bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Recency</span>
                  <span className="text-indigo-600">{claim.confidenceBreakdown.recency}%</span>
                </div>
                <Progress value={claim.confidenceBreakdown.recency} className="h-2 bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Consistency</span>
                  <span className="text-indigo-600">{claim.confidenceBreakdown.consistency}%</span>
                </div>
                <Progress value={claim.confidenceBreakdown.consistency} className="h-2 bg-slate-100" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-rose-50 border-b border-rose-100 p-4">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-rose-700 flex items-center gap-2">
                <AlertCircle size={14} />
                Limitations & Assumptions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Limitations</p>
                <ul className="space-y-2">
                  {claim.limitations.map((lim, i) => (
                    <li key={i} className="text-sm text-slate-600 flex gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      {lim}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assumptions</p>
                <ul className="space-y-2">
                  {claim.assumptions.map((asm, i) => (
                    <li key={i} className="text-sm text-slate-600 flex gap-2">
                      <span className="text-indigo-400 font-bold">•</span>
                      {asm}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm rounded-2xl bg-emerald-50 border-emerald-100">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">Validation Status</span>
              </div>
              <p className="text-sm font-bold text-emerald-800">
                This claim has been peer-reviewed and validated by the Intelligence Board.
              </p>
              <button className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-md shadow-emerald-100">
                View Validation Log
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

import { cn } from '@/lib/utils';
import { MapPin } from 'lucide-react';

export default ClaimDetailPage;