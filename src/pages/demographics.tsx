import React from 'react';
import Layout from '@/components/layout/Layout';
import ContentCard from '@/components/layout/ContentCard';
import { mockData } from '@/mocks';

const Demographics: React.FC = () => {
    return (
        <Layout title="Demographics">
            <ContentCard title="Demografía" subtitle="Aquí podrás visualizar y analizar los datos demográficos de la audiencia que interactúan con las campañas.">
                {mockData.demographics.map(demo => (
                    <div key={demo.ageRange} id="card" className="border p-4 mb-2 rounded-lg shadow">
                        <h3 className="text-lg font-semibold">Rango de Edad: {demo.ageRange}</h3>
                        <p>Género: {demo.gender}</p>
                        <p>Ubicación: {demo.location}</p>
                        <p>Porcentaje: {demo.percentage}%</p>
                    </div>
                ))}
            </ContentCard>
        </Layout>
    );
};

export default Demographics;