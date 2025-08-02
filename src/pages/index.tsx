import React from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

const Index: React.FC = () => {
    const router = useRouter();

    useEffect(() => {
        router.push('/dashboard'); // Redirige automáticamente al dashboard
    }, [router]);

    return null; // No renderiza nada en la página de inicio
};

export default Index;