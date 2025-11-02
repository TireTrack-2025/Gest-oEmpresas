// src/modules/auth/RegisterPage.tsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

// Importa a função de registro e a interface de dados
import { register, type RegisterData } from '@/services/authService'; 
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function RegisterPage() {
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState<RegisterData>({
        nome: '',
        email: '',
        senha: '',
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setIsLoading(true);

        try {
            await register(formData);
            setMessage('Cadastro realizado com sucesso! Você será redirecionado para o Login.');
            
            // Redireciona para o login após o sucesso
            setTimeout(() => navigate('/login', { replace: true }), 2000); 
            
        } catch (err) {
            let errorMessage = 'Falha desconhecida no cadastro.';
            if (err instanceof Error) {
                errorMessage = err.message;
            }
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Cadastro de Novo Usuário</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="grid gap-4">
                        
                        {/* Campo NOME */}
                        <div className="grid gap-2">
                            <Label htmlFor="nome">Nome Completo</Label>
                            <Input
                                id="nome"
                                name="nome"
                                type="text"
                                value={formData.nome}
                                onChange={handleChange}
                                placeholder="Nome Sobrenome"
                                required
                            />
                        </div>
                        
                        {/* Campo EMAIL */}
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="usuario@empresa.com"
                                required
                            />
                        </div>
                        
                        {/* Campo SENHA */}
                        <div className="grid gap-2">
                            <Label htmlFor="senha">Senha</Label>
                            <Input
                                id="senha"
                                name="senha"
                                type="password"
                                value={formData.senha}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        
                        {/* Mensagens de Status/Erro */}
                        {message && <p className="text-sm text-primary">{message}</p>}
                        {error && <p className="text-sm text-destructive font-medium">{error}</p>}

                        {/* Botão de Cadastro */}
                        <Button type="submit" className="w-full mt-4" disabled={isLoading}>
                            {isLoading ? 'Cadastrando...' : (
                                <>
                                    <UserPlus className="mr-2 size-4" /> Cadastrar
                                </>
                            )}
                        </Button>
                        
                        {/* Link para o Login */}
                        <div className="text-center text-sm mt-3">
                            Já tem uma conta? <Link to="/login" className="text-primary hover:underline">Faça Login</Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}