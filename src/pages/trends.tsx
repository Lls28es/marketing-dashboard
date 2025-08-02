import React from 'react';
import Layout from '@/components/layout/Layout';
import ContentCard from '@/components/layout/ContentCard';
import { mockData } from '@/mocks';

const Trends: React.FC = () => {
    return (
        <Layout title="Trends">
            <ContentCard title="Trends" subtitle="Te presentamos una sección donde podrás ver las tendencias en el rendimiento de las campañas a lo largo del tiempo por medio de gráficos.">
                {mockData.trends.map(trend => (
                    <div key={trend.date} id="card" className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">Fecha: {trend.date}</h3>
                        <p>Impresiones: {trend.metrics.impressions}</p>
                        <p>Clics: {trend.metrics.clicks}</p>
                        <p>Conversiones: {trend.metrics.conversions}</p>
                        <p>Gasto: ${trend.metrics.spend.toFixed(2)}</p>
                    </div>
                ))}
            </ContentCard>
        </Layout>
    );
};

export default Trends;