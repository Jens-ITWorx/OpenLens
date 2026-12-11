import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Database,
  Search,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

const StepIndicator = ({ currentStep }: { currentStep: number }) => {
  const steps = ['Upload', 'Profile', 'Semantic Mapping', 'Municipality Matching', 'Generate'];
  return (
    <div className="flex items-center justify-between w-full max-w-3xl mx-auto mb-12">
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          <div className="flex flex-col items-center gap-2">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all",
              i + 1 === currentStep ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-110" :
              i + 1 < currentStep ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"
            )}>
              {i + 1 < currentStep ? <CheckCircle2 size={20} /> : i + 1}
            </div>
            <span className={cn(
              "text-[10px] font-bold uppercase tracking-wider",
              i + 1 === currentStep ? "text-indigo-600" : "text-slate-400"
            )}>{step}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={cn("flex-1 h-0.5 mx-4", i + 1 < currentStep ? "bg-emerald-500" : "bg-slate-100")}></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const DatasetUploadPage = () => {
  const [step, setStep] = useState(1);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step === 1) {
      setIsUploading(true);
      setTimeout(() => {
        setIsUploading(false);
        setStep(2);
      }, 2000);
    } else if (step < 5) {
      setStep(step + 1);
    } else {
      navigate('/datasets');
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="space-y-2 text-center">
        <h1 className="text-4xl font-black tracking-tight text-slate-900">Ingest Knowledge</h1>
        <p className="text-slate-500 text-lg">Transform raw data into civic intelligence.</p>
      </div>

      <StepIndicator currentStep={step} />

      <div className="bg-white p-12 rounded-3xl border border-slate-200 shadow-sm min-h-[400px] flex flex-col items-center justify-center text-center">
        {step === 1 && (
          <div className="space-y-8 w-full max-w-md">
            {isUploading ? (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto animate-pulse">
                  <Loader2 size={40} className="text-indigo-600 animate-spin" />
                </div>
                <div className="space-y-2">
                  <p className="font-bold text-slate-900">Uploading & Profiling...</p>
                  <Progress value={65} className="h-2" />
                  <p className="text-xs text-slate-400">Analyzing 12,402 rows, 18 columns</p>
                </div>
              </div>
            ) : (
              <>
                <div className="w-24 h-24 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex items-center justify-center mx-auto group-hover:border-indigo-300 transition-all">
                  <Upload size={40} className="text-slate-300" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900">Select a file to upload</h3>
                  <p className="text-sm text-slate-500">CSV, JSON, or Excel files supported. Max 50MB.</p>
                </div>
                <Button onClick={handleNext} className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-100">
                  Choose File
                </Button>
              </>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 w-full">
            <div className="flex items-center gap-4 justify-center mb-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
                <CheckCircle2 size={32} />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-slate-900">Profiling Complete</h3>
                <p className="text-sm text-slate-500">We've identified the structure of your data.</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-left">
              {[
                { label: 'Rows', value: '12,402' },
                { label: 'Columns', value: '18' },
                { label: 'Quality Score', value: '94%' },
              ].map((stat, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-xl font-black text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-left">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Detected Columns</p>
              <div className="space-y-2">
                {['gemeente_code', 'inwoners_totaal', 'jaar', 'mannen', 'vrouwen'].map((col, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl">
                    <div className="flex items-center gap-3">
                      <FileText size={16} className="text-slate-400" />
                      <span className="text-sm font-bold text-slate-700">{col}</span>
                    </div>
                    <Badge variant="outline" className="text-[10px] font-bold uppercase">
                      {i === 0 ? 'Identifier' : i === 2 ? 'Temporal' : 'Numeric'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1 h-12 rounded-xl font-bold">
                Back
              </Button>
              <Button onClick={handleNext} className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-100">
                Next: Semantic Mapping
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 w-full">
            <div className="text-left space-y-2">
              <h3 className="text-xl font-bold text-slate-900">Semantic Mapping</h3>
              <p className="text-sm text-slate-500">Map your columns to OpenLens ontology concepts.</p>
            </div>

            <div className="space-y-3">
              {[
                { col: 'gemeente_code', concept: 'Municipality Identifier', confidence: 96 },
                { col: 'inwoners_totaal', concept: 'Population', confidence: 94 },
                { col: 'jaar', concept: 'Time Dimension', confidence: 91 },
              ].map((mapping, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex-1 text-left">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Column</p>
                    <p className="text-sm font-bold text-slate-700">{mapping.col}</p>
                  </div>
                  <ArrowRight size={20} className="text-slate-300" />
                  <div className="flex-1 text-left">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ontology Concept</p>
                    <p className="text-sm font-bold text-indigo-600">{mapping.concept}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Match</p>
                    <p className="text-sm font-bold text-emerald-600">{mapping.confidence}%</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1 h-12 rounded-xl font-bold">
                Back
              </Button>
              <Button onClick={handleNext} className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-100">
                Next: Municipality Matching
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8 w-full">
            <div className="text-left space-y-2">
              <h3 className="text-xl font-bold text-slate-900">Municipality Matching</h3>
              <p className="text-sm text-slate-500">Linking data rows to specific Belgian municipalities.</p>
            </div>

            <div className="p-6 bg-amber-50 border border-amber-100 rounded-2xl flex gap-4 text-left">
              <AlertCircle className="text-amber-600 shrink-0" size={24} />
              <div className="space-y-1">
                <p className="text-sm font-bold text-amber-900">Postal Code Warning</p>
                <p className="text-xs text-amber-700 leading-relaxed">
                  We detected postal codes as the primary identifier. Note that postal codes are not definitive municipality identities (e.g., 2440 covers Geel but also sub-entities). We recommend using NIS codes for 100% accuracy.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center">
                <p className="text-3xl font-black text-emerald-600">581</p>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest mt-1">Matched</p>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl text-center">
                <p className="text-3xl font-black text-slate-400">0</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Unmatched</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="outline" onClick={() => setStep(3)} className="flex-1 h-12 rounded-xl font-bold">
                Back
              </Button>
              <Button onClick={handleNext} className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-100">
                Generate Observations
              </Button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-8 w-full max-w-md">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
              <CheckCircle2 size={48} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Intelligence Generated</h3>
              <p className="text-slate-500">
                OpenLens has generated 1,240 new observations and flagged 12 potential claims based on this dataset.
              </p>
            </div>
            <div className="space-y-3">
              <Button onClick={handleNext} className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-100">
                Go to Catalog
              </Button>
              <Button variant="outline" className="w-full h-12 rounded-xl font-bold">
                View Generated Claims
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import { cn } from '@/lib/utils';

export default DatasetUploadPage;