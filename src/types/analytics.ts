
// Tipos para métricas de campañas
export interface CampaignMetrics {
    id: string;
    name: string;
    platform: 'Google' | 'Facebook' | 'Instagram';
    impressions: number;
    clicks: number;
    conversions: number;
    spend: number;
    startDate: string;
    endDate: string;
}

// Tipos para datos de rendimiento
export interface PerformanceMetrics {
    roi: number;
    cpc: number; // Costo por clic
    cpa: number; // Costo por adquisición
    conversionRate: number;
    period: string;
}

// Tipos para datos demográficos
export interface DemographicData {
    ageRange: string;
    gender: 'male' | 'female' | 'other';
    location: string;
    percentage: number;
}

// Tipos para tendencias temporales
export interface TrendData {
    date: string;
    metrics: {
        impressions: number;
        clicks: number;
        conversions: number;
        spend: number;
    };
}

// Tipo para el resumen del dashboard
export interface DashboardSummary {
    totalSpend: number;
    totalImpressions: number;
    totalClicks: number;
    totalConversions: number;
    averageROI: number;
}