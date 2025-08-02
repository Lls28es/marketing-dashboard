import React, { useMemo } from 'react';
import Layout from '@/components/layout/Layout';
import ContentCard from '@/components/layout/ContentCard';
import ChartGroupedBars from '@/components/ChartGroupedBars';
import { mockData } from '@/mocks';

const Campaigns: React.FC = () => {
    // Usar useMemo para memorizar los datos de las campañas
    const campaigns = useMemo(() => [
        { name: 'Campaña de Verano', clicks: 120, impressions: 1500, conversions: 30 },
        { name: 'Google Search', clicks: 200, impressions: 3000, conversions: 50 },
        { name: 'Instagram Store', clicks: 180, impressions: 2500, conversions: 40 },
    ], []); // Dependencias vacías, se ejecuta solo una vez

    return (
        <Layout title="Campaigns">
            <ContentCard title="Campañas" subtitle="Visualiza el rendimiento de tus campañas.">
                {mockData.campaigns.map(campaign => (
                    <div key={campaign.id} id="card" className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">{campaign.name}</h3>
                        <p>Impresiones: {campaign.impressions}</p>
                        <p>Clics: {campaign.clicks}</p>
                        <p>Conversiones: {campaign.conversions}</p>
                        <p>Gasto: ${campaign.spend.toFixed(2)}</p>
                    </div>
                ))}
                <div className="mx-auto">
                    <ChartGroupedBars campaigns={campaigns} />
                </div>
            </ContentCard>
        </Layout>
    );
};

export default Campaigns;