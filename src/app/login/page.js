"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { 
  Mail, 
  Lock, 
  LogIn, 
  ArrowLeft, 
  Eye, 
  EyeOff, 
  AlertCircle,
  Sparkles,
  Shield,
  Key,
  UserPlus,
  Globe,
  Bell,
  CheckCircle
} from 'lucide-react';

const LoginPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    senha: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const response = await axios.post('http://localhost:8080/api/v1/auth/login', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        setShowSuccess(true);
        setTimeout(() => {
          router.push('/');
        }, 1500);
      }
    } catch (error) {
      if (error.response?.status === 400 && error.response.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.status === 401) {
        setErrors({ general: 'Email ou senha incorretos' });
      } else {
        setErrors({ general: 'Erro ao fazer login. Tente novamente.' });
      }
      console.error('Erro ao fazer login:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden">
      
      {/* Efeitos de luz no background */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -top-20 -right-40 w-[700px] h-[700px] bg-gradient-to-bl from-blue-500/10 via-cyan-400/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-navy-800/20 via-blue-700/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-blue-900/30 via-navy-800/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Partículas de luz */}
      <div className="absolute top-20 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-twinkle"></div>
      <div className="absolute top-40 right-1/3 w-1 h-1 bg-blue-400 rounded-full animate-twinkle delay-700"></div>
      <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-cyan-300 rounded-full animate-twinkle delay-1000"></div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => router.back()}
              className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 mb-6"
            >
              <ArrowLeft className="w-4 h-4 text-blue-300 group-hover:text-cyan-300" />
              <span className="text-blue-200 group-hover:text-cyan-200">Voltar</span>
            </button>

            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-cyan-500/20">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-300 text-sm font-medium">Login Seguro</span>
              </div>
              
              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent mb-4">
                Bem-vindo de Volta
              </h1>
              <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
                Entre na sua conta para acessar todos os eventos
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coluna Esquerda - Benefícios */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Por que fazer login?</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-lg mt-0.5">
                      <span className="text-green-400 text-sm">✓</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Acesso Completo</p>
                      <p className="text-blue-300/70 text-sm">Acesse todos os eventos disponíveis</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-lg mt-0.5">
                      <span className="text-blue-400 text-sm">✓</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Crie Eventos</p>
                      <p className="text-blue-300/70 text-sm">Organize seus próprios eventos</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-lg mt-0.5">
                      <span className="text-purple-400 text-sm">✓</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Receba Notificações</p>
                      <p className="text-blue-300/70 text-sm">Fique por dentro das novidades</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-lg mt-0.5">
                      <span className="text-yellow-400 text-sm">✓</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Salve Preferências</p>
                      <p className="text-blue-300/70 text-sm">Personalize sua experiência</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Estatísticas */}
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-600/20 rounded-xl">
                    <Globe className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Comunidade Ativa</h3>
                    <p className="text-blue-300/70 text-sm">Junte-se a milhares de usuários</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-xl border border-blue-500/10">
                    <div className="text-2xl font-bold text-white mb-1">1.5K+</div>
                    <div className="text-blue-300/70 text-sm">Eventos</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl border border-blue-500/10">
                    <div className="text-2xl font-bold text-white mb-1">10K+</div>
                    <div className="text-blue-300/70 text-sm">Usuários</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl border border-blue-500/10">
                    <div className="text-2xl font-bold text-white mb-1">24/7</div>
                    <div className="text-blue-300/70 text-sm">Suporte</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl border border-blue-500/10">
                    <div className="text-2xl font-bold text-white mb-1">99%</div>
                    <div className="text-blue-300/70 text-sm">Satisfação</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna Central - Formulário */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-lg opacity-70"></div>
                      <div className="relative p-3 bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl border border-cyan-500/30">
                        <Key className="w-6 h-6 text-cyan-300" />
                      </div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Acesse sua conta</h2>
                      <p className="text-blue-300/70">Use suas credenciais para entrar</p>
                    </div>
                  </div>
                  
                  {showSuccess && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-600/20 rounded-full border border-green-500/30">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-green-300 text-sm">Login realizado!</span>
                    </div>
                  )}
                </div>

                {errors.general && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm border border-red-400/30 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-300" />
                    <p className="text-red-200">{errors.general}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-200 mb-3">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-lg">
                          <Mail className="w-4 h-4 text-cyan-400" />
                        </div>
                        <span>Endereço de Email</span>
                      </div>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30 ${
                        errors.email ? 'border-red-400/50' : 'border-blue-500/20'
                      }`}
                      placeholder="seu@email.com"
                    />
                    {errors.email && (
                      <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Senha */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-200 mb-3">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-lg">
                          <Lock className="w-4 h-4 text-blue-400" />
                        </div>
                        <span>Senha</span>
                      </div>
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="senha"
                        value={formData.senha}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30 pr-12 ${
                          errors.senha ? 'border-red-400/50' : 'border-blue-500/20'
                        }`}
                        placeholder="Digite sua senha"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors duration-300 border border-blue-500/20"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 text-blue-300" />
                        ) : (
                          <Eye className="w-4 h-4 text-blue-300" />
                        )}
                      </button>
                    </div>
                    {errors.senha && (
                      <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.senha}
                      </span>
                    )}
                  </div>

                  {/* Opções */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-5 h-5 bg-white/5 border border-blue-500/30 rounded-md peer-checked:bg-gradient-to-r peer-checked:from-cyan-500 peer-checked:to-blue-600 peer-checked:border-transparent transition-all duration-300 group-hover:border-cyan-500/50 flex items-center justify-center">
                          {rememberMe && (
                            <span className="w-2 h-2 bg-white rounded-sm"></span>
                          )}
                        </div>
                      </div>
                      <span className="text-blue-300 group-hover:text-blue-200 transition-colors">
                        Lembrar de mim
                      </span>
                    </label>
                    
                    <button
                      type="button"
                      onClick={() => router.push('/recuperar-senha')}
                      className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors duration-300"
                    >
                      Esqueceu a senha?
                    </button>
                  </div>

                  {/* Botão de Login */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative overflow-hidden w-full mt-8"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                    <div className="relative flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Entrando...</span>
                        </>
                      ) : (
                        <>
                          <LogIn className="w-5 h-5" />
                          <span>Entrar na Conta</span>
                          <Sparkles className="w-4 h-4" />
                        </>
                      )}
                    </div>
                  </button>

                  {/* Divisor */}
                  <div className="relative flex items-center py-6">
                    <div className="flex-grow border-t border-blue-500/20"></div>
                    <span className="flex-shrink mx-4 text-blue-300 text-sm">ou continue com</span>
                    <div className="flex-grow border-t border-blue-500/20"></div>
                  </div>

                  {/* Login Social */}
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      className="flex items-center justify-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 group"
                    >
                      <svg className="w-5 h-5 text-blue-300 group-hover:text-cyan-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span className="text-blue-200 group-hover:text-cyan-200">GitHub</span>
                    </button>
                    
                    <button
                      type="button"
                      className="flex items-center justify-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 group"
                    >
                      <svg className="w-5 h-5 text-blue-300 group-hover:text-cyan-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.555-2.005.959-3.127 1.184-.896-.959-2.173-1.559-3.591-1.559-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.397 0-.79-.023-1.177-.067 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 14.307-14.306 0-.22-.005-.438-.015-.654.961-.689 1.8-1.56 2.46-2.548l-.047-.02z"/>
                      </svg>
                      <span className="text-blue-200 group-hover:text-cyan-200">Twitter</span>
                    </button>
                  </div>

                  {/* Cadastro */}
                  <div className="text-center pt-6">
                    <p className="text-blue-300">
                      Não tem uma conta?{' '}
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          router.push('/usuario/create');
                        }}
                        className="group inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-300"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Criar conta gratuita</span>
                      </button>
                    </p>
                  </div>
                </form>
              </div>

              {/* Informações de segurança */}
              <div className="mt-6 text-center">
                <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-blue-500/10">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400" />
                    <span className="text-green-300 text-sm">Conexão segura</span>
                  </div>
                  <div className="w-px h-4 bg-blue-500/20"></div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span className="text-cyan-300 text-sm">Dados criptografados</span>
                  </div>
                  <div className="w-px h-4 bg-blue-500/20"></div>
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-300 text-sm">Notificações</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center">
            <p className="text-blue-300/50 text-sm">
              Ao entrar, você concorda com nossos{' '}
              <a href="#" className="text-blue-300 hover:text-cyan-300 underline">
                Termos de Serviço
              </a>{' '}
              e{' '}
              <a href="#" className="text-blue-300 hover:text-cyan-300 underline">
                Política de Privacidade
              </a>
              . Sua segurança é nossa prioridade.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        .animate-twinkle {
          animation: twinkle 3s infinite;
        }
      `}</style>
    </div>
  );
};

export default LoginPage;