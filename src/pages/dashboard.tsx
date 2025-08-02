import React from 'react';
import Layout from '@/components/layout/Layout';
import ContentCard from '@/components/layout/ContentCard';
import { mockData } from '@/mocks';

const Dashboard: React.FC = () => {
    const totalImpressions = mockData.campaigns.reduce((acc, campaign) => acc + campaign.impressions, 0);
    const totalClicks = mockData.campaigns.reduce((acc, campaign) => acc + campaign.clicks, 0);
    const totalConversions = mockData.campaigns.reduce((acc, campaign) => acc + campaign.conversions, 0);
    const totalSpend = mockData.campaigns.reduce((acc, campaign) => acc + campaign.spend, 0);
    const averageROI = totalSpend ? (totalConversions / totalSpend) * 100 : 0; // Ejemplo de cálculo de ROI

    return (
        <Layout title="Dashboard">
            <div className="p-6 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Bienvenido "nombre de usuario ejemplo"</h2>
                <p className="mb-4 text-black">En esta página podrás tener una visión general de las métricas de rendimiento de las campañas.</p>
                <div id="card" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">Total Impresiones</h3>
                        <p>{totalImpressions}</p>
                    </div>
                    <div className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">Total Clics</h3>
                        <p>{totalClicks}</p>
                    </div>
                    <div className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">Total Conversiones</h3>
                        <p>{totalConversions}</p>
                    </div>
                    <div className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">Gasto Total</h3>
                        <p>${totalSpend.toFixed(2)}</p>
                    </div>
                    <div className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">ROI Promedio</h3>
                        <p>{averageROI.toFixed(2)}%</p>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;