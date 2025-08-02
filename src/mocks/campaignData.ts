import { CampaignMetrics } from '../types/analytics';

export const mockCampaigns: CampaignMetrics[] = [
    {
        id: 'camp_001',
        name: 'Campaña de Verano 2024',
        platform: 'Facebook',
        impressions: 150000,
        clicks: 3500,
        conversions: 250,
        spend: 1500.00,
        startDate: '2024-01-01',
        endDate: '2024-01-31'
    },
    {
        id: 'camp_002',
        name: 'Google Search Q1',
        platform: 'Google',
        impressions: 200000,
        clicks: 4200,
        conversions: 320,
        spend: 2000.00,
        startDate: '2024-01-01',
        endDate: '2024-01-31'
    },
    {
        id: 'camp_003',
        name: 'Instagram Stories Promoción',
        platform: 'Instagram',
        impressions: 80000,
        clicks: 2800,
        conversions: 180,
        spend: 1000.00,
        startDate: '2024-01-01',
        endDate: '2024-01-31'
    }
];