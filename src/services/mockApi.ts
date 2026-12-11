import { MOCK_MUNICIPALITIES, MOCK_CLAIMS, MOCK_OBSERVATIONS, MOCK_EVIDENCE, MOCK_DATASETS, MOCK_RISKS, MOCK_OPPORTUNITIES, MOCK_CASES, MOCK_ONTOLOGY } from '../data/mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const municipalitiesApi = {
  getAll: async () => { await delay(300); return MOCK_MUNICIPALITIES; },
  getById: async (id: string) => { await delay(200); return MOCK_MUNICIPALITIES.find(m => m.id === id); },
};

export const claimsApi = {
  getAll: async () => { await delay(300); return MOCK_CLAIMS; },
  getById: async (id: string) => { await delay(200); return MOCK_CLAIMS.find(c => c.id === id); },
  getByMunicipality: async (mId: string) => { await delay(200); return MOCK_CLAIMS.filter(c => c.municipalityId === mId); },
};

export const observationsApi = {
  getByIds: async (ids: string[]) => { await delay(200); return MOCK_OBSERVATIONS.filter(o => ids.includes(o.id)); },
};

export const evidenceApi = {
  getByIds: async (ids: string[]) => { await delay(200); return MOCK_EVIDENCE.filter(e => ids.includes(e.id)); },
};

export const datasetsApi = {
  getAll: async () => { await delay(300); return MOCK_DATASETS; },
  getById: async (id: string) => { await delay(200); return MOCK_DATASETS.find(d => d.id === id); },
};

export const casesApi = {
  getAll: async () => { await delay(300); return MOCK_CASES; },
  getById: async (id: string) => { await delay(200); return MOCK_CASES.find(c => c.id === id); },
};

export const ontologyApi = {
  getAll: async () => { await delay(300); return MOCK_ONTOLOGY; },
};

export const intelligenceApi = {
  getRisksByMunicipality: async (mId: string) => { await delay(200); return MOCK_RISKS.filter(r => r.municipalityId === mId); },
  getOpportunitiesByMunicipality: async (mId: string) => { await delay(200); return MOCK_OPPORTUNITIES.filter(o => o.municipalityId === mId); },
};