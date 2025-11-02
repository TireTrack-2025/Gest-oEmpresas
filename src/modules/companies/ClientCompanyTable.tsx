// src/modules/companies/ClientCompanyTable.tsx

import React from 'react';
import { type ClientCompany } from '@/types/company';
import { cn } from '@/lib/utils';
// ⬅️ NOVOS IMPORTS: Ícones, Navegação e Serviço de Exclusão
import { Edit, Trash2 } from 'lucide-react'; 
import { Button } from '@/components/ui/button'; 
import { useNavigate } from 'react-router-dom';
import { deleteEmpresa } from '@/services/empresaService'; 

// Subcomponente para estilizar o status (mantido)
const StatusBadge: React.FC<{ status: ClientCompany['status'] }> = ({ status }) => {
  const isActive = status === 'Ativo';
  return (
    <span
      className={cn(
        "px-2 py-0.5 rounded-full text-xs font-medium",
        isActive
          ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
          : "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
      )}
    >
      {status}
    </span>
  );
};


interface ClientCompanyTableProps {
  companies: ClientCompany[];
  // ⬅️ NOVO: Prop para recarregar a lista após a exclusão
  onDeleteSuccess: () => void; 
}


export const ClientCompanyTable: React.FC<ClientCompanyTableProps> = ({ companies, onDeleteSuccess }) => {
  const navigate = useNavigate();

  // ⬅️ LÓGICA DE EXCLUSÃO
  const handleDelete = async (companyId: string, companyName: string) => {
    if (window.confirm(`Tem certeza que deseja EXCLUIR a empresa "${companyName}"? Esta ação não pode ser desfeita.`)) {
      try {
        await deleteEmpresa(companyId); // Chama o serviço (mockado)
        alert(`Empresa "${companyName}" excluída com sucesso!`);
        onDeleteSuccess(); // Avisa o ClientCompanyPage para recarregar os dados
      } catch (error) {
        alert("Erro ao excluir a empresa. Tente novamente.");
        console.error("Erro na exclusão:", error);
      }
    }
  };

  // ⬅️ LÓGICA DE EDIÇÃO (Apenas redireciona para a rota de edição)
  const handleEdit = (companyId: string) => {
    navigate(`/empresas/editar/${companyId}`);
  };

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="min-w-full divide-y divide-border">
        <thead className="bg-secondary/20 text-secondary-foreground">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Nome da Empresa</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">CNPJ</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Usuários ativos</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">Data Cadastro</th>
            <th className="px-4 py-3 text-center text-xs font-medium uppercase tracking-wider">Ações</th> {/* ⬅️ NOVA COLUNA */}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-card">
          {companies.map((company) => (
            <tr key={company.id} className="hover:bg-secondary/10">
              <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-foreground">{company.nome}</td>
              <td className="whitespace-nowrap px-4 py-3 text-sm text-muted-foreground">{company.cnpj}</td>
              <td className="whitespace-nowrap px-4 py-3 text-sm">
                <StatusBadge status={company.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-sm text-muted-foreground">{company.usuariosAtivos}</td>
              <td className="whitespace-nowrap px-4 py-3 text-sm text-muted-foreground">{company.dataCadastro}</td>
              
              {/* ⬅️ COLUNA DE AÇÕES COM BOTÕES */}
              <td className="flex justify-center items-center gap-2 px-4 py-2">
                {/* Botão de Edição */}
                <Button variant="ghost" size="icon" onClick={() => handleEdit(company.id)}>
                  <Edit className="size-4 text-primary/80 hover:text-primary" />
                </Button>
                {/* Botão de Exclusão */}
                <Button variant="ghost" size="icon" onClick={() => handleDelete(company.id, company.nome)}>
                  <Trash2 className="size-4 text-destructive/80 hover:text-destructive" />
                </Button>
              </td>
            </tr>
          ))}
          {companies.length === 0 && (
            <tr>
              <td colSpan={6} className="py-8 text-center text-muted-foreground"> {/* Colspan ajustado para 6 */}
                Nenhuma empresa encontrada.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};