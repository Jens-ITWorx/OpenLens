import { Municipality, Claim, Observation, Evidence, Dataset, Risk, Opportunity, Case, OntologyConcept } from '../types';

export const MOCK_MUNICIPALITIES: Municipality[] = [
  { id: 'geel', name: 'Geel', province: 'Antwerpen', region: 'Vlaanderen', population: 41146, postalCodes: ['2440'], coordinates: [4.990, 51.161] },
  { id: 'antwerpen', name: 'Antwerpen', province: 'Antwerpen', region: 'Vlaanderen', population: 530630, postalCodes: ['2000', '2018', '2020', '2030', '2050', '2060', '2100', '2140', '2170', '2180', '2600', '2610'], coordinates: [4.402, 51.219] },
  { id: 'gent', name: 'Gent', province: 'Oost-Vlaanderen', region: 'Vlaanderen', population: 265086, postalCodes: ['9000'], coordinates: [3.730, 51.050] },
  { id: 'leuven', name: 'Leuven', province: 'Vlaams-Brabant', region: 'Vlaanderen', population: 102275, postalCodes: ['3000'], coordinates: [4.700, 50.879] },
  { id: 'hasselt', name: 'Hasselt', province: 'Limburg', region: 'Vlaanderen', population: 79524, postalCodes: ['3500'], coordinates: [5.338, 50.930] },
  { id: 'mechelen', name: 'Mechelen', province: 'Antwerpen', region: 'Vlaanderen', population: 86921, postalCodes: ['2800'], coordinates: [4.477, 51.025] },
  { id: 'brugge', name: 'Brugge', province: 'West-Vlaanderen', region: 'Vlaanderen', population: 118509, postalCodes: ['8000'], coordinates: [3.224, 51.209] },
  { id: 'kortrijk', name: 'Kortrijk', province: 'West-Vlaanderen', region: 'Vlaanderen', population: 77741, postalCodes: ['8500'], coordinates: [3.264, 50.828] },
  { id: 'namur', name: 'Namur', province: 'Namur', region: 'Wallonië', population: 111432, postalCodes: ['5000'], coordinates: [4.867, 50.467] },
  { id: 'liege', name: 'Liège', province: 'Liège', region: 'Wallonië', population: 197217, postalCodes: ['4000'], coordinates: [5.573, 50.633] },
  { id: 'charleroi', name: 'Charleroi', province: 'Hainaut', region: 'Wallonië', population: 201816, postalCodes: ['6000'], coordinates: [4.444, 50.411] },
  { id: 'brussels', name: 'Brussel', province: 'Brussel', region: 'Brussel', population: 188737, postalCodes: ['1000'], coordinates: [4.351, 50.850] },
];

export const MOCK_DATASETS: Dataset[] = [
  { id: 'statbel-pop', name: 'Statbel Population History', source: 'Statbel', description: 'Official Belgian population data per municipality.', updatedAt: '2024-01-15', status: 'active' },
  { id: 'fluvius-energy', name: 'Fluvius Energy Consumption', source: 'Fluvius', description: 'Aggregated electricity and gas consumption.', updatedAt: '2023-12-10', status: 'active' },
];

export const MOCK_EVIDENCE: Evidence[] = [
  { id: 'ev-1', datasetId: 'statbel-pop', title: 'Population Growth 2020-2025', value: 8.4, unit: '%', timestamp: '2024-01-15' },
  { id: 'ev-2', datasetId: 'fluvius-energy', title: 'Average Household Consumption', value: 3200, unit: 'kWh', timestamp: '2023-12-10' },
];

export const MOCK_OBSERVATIONS: Observation[] = [
  { id: 'obs-1', municipalityId: 'geel', domain: 'population', title: 'High Population Growth', description: 'Geel shows a significant upward trend in population compared to regional averages.', evidenceIds: ['ev-1'], timestamp: '2024-02-01' },
];

export const MOCK_CLAIMS: Claim[] = [
  {
    id: 'cl-1',
    municipalityId: 'geel',
    domain: 'population',
    title: 'Geel grows faster than comparable municipalities',
    description: 'Analysis of demographic trends indicates that Geel is experiencing accelerated growth relative to its peer group.',
    status: 'validated',
    confidence: 82,
    confidenceBreakdown: { dataQuality: 90, methodology: 80, recency: 85, consistency: 75 },
    observationIds: ['obs-1'],
    limitations: ['Peer group is currently mocked.', 'Mobility and energy data are not yet connected.'],
    assumptions: ['Growth trend is linear.', 'Migration patterns remain stable.']
  },
];

export const MOCK_RISKS: Risk[] = [
  { id: 'rk-1', municipalityId: 'geel', title: 'Housing Shortage', description: 'Rapid population growth may lead to a shortage of affordable housing.', probability: 0.7, impact: 0.8, claimIds: ['cl-1'] },
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  { id: 'op-1', municipalityId: 'geel', title: 'Economic Expansion', description: 'Increased population provides a larger workforce and consumer base.', potential: 0.75, claimIds: ['cl-1'] },
];

export const MOCK_CASES: Case[] = [
  { id: 'cs-1', title: 'Urban Expansion Strategy 2030', question: 'How should Geel adapt its infrastructure to accommodate projected growth?', status: 'open', municipalityIds: ['geel'], claimIds: ['cl-1'], evidenceIds: ['ev-1'], updatedAt: '2024-02-10' },
];

export const MOCK_ONTOLOGY: OntologyConcept[] = [
  { id: 'ont-1', name: 'Population Growth', domain: 'population', description: 'The increase in the number of individuals in a population.', synonyms: ['Demographic growth', 'Inhabitant increase'], units: ['%', 'absolute'] },
];