export type Domain = 'administrative' | 'population' | 'energy' | 'mobility' | 'climate' | 'housing' | 'economy' | 'services';

export interface Municipality {
  id: string;
  name: string;
  province: string;
  region: 'Vlaanderen' | 'Wallonië' | 'Brussel';
  population: number;
  postalCodes: string[];
  coordinates: [number, number];
}

export interface Dataset {
  id: string;
  name: string;
  source: string;
  description: string;
  updatedAt: string;
  status: 'active' | 'deprecated' | 'processing';
}

export interface Evidence {
  id: string;
  datasetId: string;
  title: string;
  value: number | string;
  unit?: string;
  timestamp: string;
  sourceUrl?: string;
}

export interface Observation {
  id: string;
  municipalityId: string;
  domain: Domain;
  title: string;
  description: string;
  evidenceIds: string[];
  timestamp: string;
}

export interface ConfidenceBreakdown {
  dataQuality: number;
  methodology: number;
  recency: number;
  consistency: number;
}

export interface Claim {
  id: string;
  municipalityId: string;
  domain: Domain;
  title: string;
  description: string;
  status: 'validated' | 'disputed' | 'hypothetical';
  confidence: number;
  confidenceBreakdown: ConfidenceBreakdown;
  observationIds: string[];
  limitations: string[];
  assumptions: string[];
}

export interface Risk {
  id: string;
  municipalityId: string;
  title: string;
  description: string;
  probability: number;
  impact: number;
  claimIds: string[];
}

export interface Opportunity {
  id: string;
  municipalityId: string;
  title: string;
  description: string;
  potential: number;
  claimIds: string[];
}

export interface Case {
  id: string;
  title: string;
  question: string;
  status: 'open' | 'closed' | 'archived';
  municipalityIds: string[];
  claimIds: string[];
  evidenceIds: string[];
  updatedAt: string;
}

export interface OntologyConcept {
  id: string;
  name: string;
  domain: Domain;
  description: string;
  synonyms: string[];
  units: string[];
}