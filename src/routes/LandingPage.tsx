// src/routes/LandingPage.tsx

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext'; 

export function LandingPage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.tipoAcesso === 'Proprietaria') {
            // Se for nossa empresa, vá para a gestão de empresas (principal)
            navigate('/empresas', { replace: true });
        } else if (user?.tipoAcesso === 'Cliente') {
            // Se for uma empresa cliente, vá para o dashboard específico dela
            navigate('/dashboard', { replace: true }); 
        } else {
            // Em qualquer outro caso inesperado, vá para a home genérica
            navigate('/dashboard', { replace: true }); 
        }
    }, [user, navigate]);

    // Mostra um spinner enquanto decide para onde ir
    return <div className="min-h-screen flex items-center justify-center">Redirecionando...</div>;
}