// src/modules/companies/ClientCompanyPage.tsx

<<<<<<< HEAD
import React, { useState, useEffect, useMemo } from 'react';
=======
import { useState, useEffect, useMemo } from 'react';
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
import { Plus, Search, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { type ClientCompany } from '@/types/company';
import { getEmpresas } from '@/services/empresaService';
<<<<<<< HEAD
// ⬅️ NOVO: Importar o hook de autenticação
import { useAuth } from '@/contexts/AuthContext'; 
=======
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ClientCompanyTable } from './ClientCompanyTable'; // Importa a tabela

export function ClientCompanyPage() {
  const [empresas, setEmpresas] = useState<ClientCompany[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
<<<<<<< HEAD
  // ⬅️ Puxa o objeto user do contexto
  const { user } = useAuth(); 

  // --- LÓGICA DE RESTRIÇÃO DE ACESSO POR EMPRESA (TipoAcesso) ---
  // Se o usuário não for da empresa proprietária, ele não deve ver esta lista
  if (user?.tipoAcesso !== 'Proprietaria') {
    useEffect(() => {
      // Redireciona para a rota raiz de DECISÃO se não for Proprietária
      // O componente LandingPage (na rota /) irá decidir o destino final (/dashboard)
      navigate('/', { replace: true }); 
    }, [navigate]);
    return <div>Acesso restrito. Redirecionando para o Dashboard...</div>; 
  }
  
  // --- LÓGICA DE PERMISSÃO POR CARGO ---
  // Apenas SuperAdmin pode adicionar/gerenciar
  const canAddCompany = user?.permissao === 'SuperAdmin'; 
  
  
=======

>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
  // Função de Carregamento de Dados (Fetch)
  const fetchEmpresas = async () => {
    setIsLoading(true);
    try {
      const response = await getEmpresas();
      setEmpresas(response.data);
    } catch (error) {
      console.error("Erro ao buscar empresas:", error);
    } finally {
      setIsLoading(false);
    }
  };

<<<<<<< HEAD
  // ⬅️ O useEffect usa a função fetchEmpresas para carregar os dados
=======
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
  useEffect(() => {
    fetchEmpresas();
  }, []);

  // Lógica de Busca/Filtro
  const filteredEmpresas = useMemo(() => {
    if (!searchTerm) return empresas;
    const lowerCaseSearch = searchTerm.toLowerCase();

    return empresas.filter(empresa =>
      empresa.nome.toLowerCase().includes(lowerCaseSearch) ||
      empresa.cnpj.includes(searchTerm)
    );
  }, [empresas, searchTerm]);

  const handleCadastrarEmpresa = () => {
<<<<<<< HEAD
=======
    // Redireciona para a rota de cadastro (a ser implementada)
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
    navigate('/empresas/cadastrar'); 
  };
  
  // O número de empresas cadastradas total (antes do filtro)
  const totalEmpresas = empresas.length;

  return (
<<<<<<< HEAD
=======
    // O p-8 pt-6 simula o padding interno da área de conteúdo
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* HEADER DA PÁGINA: Título e Botão de Ação */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Gestão de Empresas Clientes</h1>
<<<<<<< HEAD
        
        {/* ⬅️ RESTRIÇÃO DE PERMISSÃO: O botão só aparece para SuperAdmin */}
        {canAddCompany && (
          <Button onClick={handleCadastrarEmpresa}>
            <Plus className="mr-2 size-4" /> Cadastrar Empresa
          </Button>
        )}
      </div>

      {/* Estatísticas (Total de empresas) */}
=======
        <Button onClick={handleCadastrarEmpresa}>
          <Plus className="mr-2 size-4" /> Cadastrar Empresa
        </Button>
      </div>

      {/* Estatísticas (170 empresas cadastradas) */}
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
      <p className="text-muted-foreground">
        {totalEmpresas} empresas cadastradas
      </p>

      {/* BARRA DE BUSCA E AÇÕES */}
      <div className="flex items-center gap-4">
        {/* Input de Busca */}
        <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por empresa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
<<<<<<< HEAD
              className="pl-10"
            />
        </div>
=======
              className="pl-10" // Adiciona padding para o ícone
            />
        </div>
        {/* Botão de Busca (Opcional: A busca já é feita em tempo real no input) */}
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
        <Button variant="outline">Buscar</Button> 
      </div>

      {/* CONTEÚDO PRINCIPAL: Tabela */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="ml-2">Carregando dados...</p>
        </div>
      ) : (
<<<<<<< HEAD
        // ⬅️ CONEXÃO: Passa a função fetchEmpresas para o recarregamento pós-exclusão
        <ClientCompanyTable 
            companies={filteredEmpresas} 
            onDeleteSuccess={fetchEmpresas} 
        />
=======
        <ClientCompanyTable companies={filteredEmpresas} />
>>>>>>> 0f00bc0b01e6f138ca44129be77bb678ebcc1336
      )}
    </div>
  );
}