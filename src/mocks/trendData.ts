import { TrendData } from '../types/analytics';

export const mockTrends: TrendData[] = [
    {
        date: '2024-01-01',
        metrics: {
            impressions: 50000,
            clicks: 1200,
            conversions: 85,
            spend: 500.00
        }
    },
    {
        date: '2024-01-02',
        metrics: {
            impressions: 52000,
            clicks: 1300,
            conversions: 90,
            spend: 520.00
        }
    },
    {
        date: '2024-01-03',
        metrics: {
            impressions: 48000,
            clicks: 1150,
            conversions: 82,
            spend: 480.00
        }
    }
];