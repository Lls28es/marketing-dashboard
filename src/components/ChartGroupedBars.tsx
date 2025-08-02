import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
// grouped bars
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ChartGroupedBars {
    campaigns: {
        name: string;
        clicks: number;
        impressions: number;
        conversions: number;
    }[];
}

const ChartGroupedBars: React.FC<ChartGroupedBars> = ({ campaigns }) => {
    const labels = campaigns.map(campaign => campaign.name);

    const chartData = {
        labels: labels,
        datasets: [
            {
                label: 'Clics',
                data: campaigns.map(campaign => campaign.clicks),
                backgroundColor: 'rgba(75, 192, 192, 0.6)', // Color para clics
            },
            {
                label: 'Impresiones',
                data: campaigns.map(campaign => campaign.impressions),
                backgroundColor: 'rgba(255, 99, 132, 0.6)', // Color para impresiones
            },
            {
                label: 'Conversiones',
                data: campaigns.map(campaign => campaign.conversions),
                backgroundColor: 'rgba(255, 206, 86, 0.6)', // Color para conversiones
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
            },
        },
        plugins: {
            legend: {
                display: true,
            },
        },
    };

    return <Bar data={chartData} options={options} style={{ height: '90vh', width: '70vw' }} />;
};

export default React.memo(ChartGroupedBars);