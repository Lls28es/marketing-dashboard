import React, { useMemo } from 'react';
import Layout from '@/components/layout/Layout';
import ContentCard from '@/components/layout/ContentCard';
import ChartBars from '@/components/ChartBars';
import { mockData } from '@/mocks';

const Performance: React.FC = () => {
    const labels = useMemo(() => mockData.performance.map(performance => performance.period), []);
    const data = useMemo(() => mockData.performance.map(performance => performance.roi), []);

    return (
        <Layout title="Performance">
            <ContentCard title="Performance" subtitle="Revisa las métricas de rendimiento de tus campañas, gráficos y datos relacionados con el rendimiento de las campañas, como ROI, CPC, CPA, etc.">
                {mockData.performance.map(performance => (
                    <div key={performance.period} id="card" className="border p-4 mb-2 rounded-lg shadow mx-5">
                        <h3 className="text-lg font-semibold">Periodo: {performance.period}</h3>
                        <p>ROI: {performance.roi}</p>
                        <p>CPC: ${performance.cpc}</p>
                        <p>CPA: ${performance.cpa}</p>
                        <p>Tasa de conversión: {performance.conversionRate * 100}%</p>
                    </div>
                ))}
                <div className="mx-auto">
                    <ChartBars labels={labels} data={data} />
                </div>
            </ContentCard>
        </Layout>
    );
};

export default Performance;