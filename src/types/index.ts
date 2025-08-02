import { CampaignMetrics, DashboardSummary, DemographicData, PerformanceMetrics, TrendData } from './analytics';

export type {
    CampaignMetrics,
    PerformanceMetrics,
    DemographicData,
    TrendData,
    DashboardSummary
} from './analytics';

// También exportamos un namespace con todos los tipos agrupados
export namespace Analytics {
    export type Campaign = CampaignMetrics;
    export type Performance = PerformanceMetrics;
    export type Demographic = DemographicData;
    export type Trend = TrendData;
    export type Summary = DashboardSummary;
}