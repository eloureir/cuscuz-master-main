"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { 
  Mail, 
  Lock, 
  User, 
  IdCard, 
  Phone, 
  Calendar, 
  UserPlus, 
  ArrowLeft, 
  Eye, 
  EyeOff, 
  AlertCircle,
  CheckCircle,
  Sparkles,
  Shield,
  Award
} from 'lucide-react';

// Função auxiliar para calcular idade
const calculateAge = (birthDate) => {
  if (!birthDate) return 0;
  
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};

const formatCPF = (cpf) => {
  if (!cpf) return '';
  cpf = cpf.replace(/\D/g, '');
  
  if (cpf.length <= 11) {
    cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
    cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
    cpf = cpf.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  
  return cpf.substring(0, 14);
};

const formatPhone = (phone) => {
  if (!phone) return '';
  phone = phone.replace(/\D/g, '');
  
  if (phone.length <= 11) {
    if (phone.length <= 10) {
      phone = phone.replace(/(\d{2})(\d)/, '($1) $2');
      phone = phone.replace(/(\d{4})(\d)/, '$1-$2');
    } else {
      phone = phone.replace(/(\d{2})(\d)/, '($1) $2');
      phone = phone.replace(/(\d{5})(\d)/, '$1-$2');
    }
  }
  
  return phone.substring(0, 15);
};

const CadastroPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1); // 1: Informações básicas, 2: Informações adicionais
  const [selectedType, setSelectedType] = useState('USUARIO');
  
  const [formData, setFormData] = useState({
    email: '',
    senha: '',
    nome: '',
    cpf: '',
    telefone: '',
    tipo: 'USUARIO',
    dataNascimento: ''
  });

  const userTypes = [
    { 
      value: 'USUARIO', 
      label: 'Participante',
      description: 'Explore e participe de eventos incríveis',
      icon: '👤',
      color: 'from-blue-500/20 to-cyan-600/20'
    },
    { 
      value: 'ORGANIZADOR', 
      label: 'Organizador',
      description: 'Crie e gerencie seus próprios eventos',
      icon: '🎯',
      color: 'from-purple-500/20 to-pink-600/20'
    },
    { 
      value: 'ADMINISTRADOR', 
      label: 'Administrador',
      description: 'Gerencie todo o sistema de eventos',
      icon: '👑',
      color: 'from-yellow-500/20 to-amber-600/20'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    if (name === 'cpf') {
      formattedValue = formatCPF(value);
    } else if (name === 'telefone') {
      formattedValue = formatPhone(value);
    }

    setFormData(prev => ({
      ...prev,
      [name]: formattedValue
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setFormData(prev => ({ ...prev, tipo: type }));
  };

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'O email deve ser preenchido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'O email deve ser válido';
    }

    if (!formData.senha) {
      newErrors.senha = 'A senha deve ser preenchida';
    } else if (formData.senha.length < 6) {
      newErrors.senha = 'A senha deve ter no mínimo 6 caracteres';
    }

    if (!formData.nome) {
      newErrors.nome = 'O nome deve ser preenchido';
    } else if (formData.nome.length < 3) {
      newErrors.nome = 'O nome deve ter no mínimo 3 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    const cpfLimpo = formData.cpf.replace(/\D/g, '');
    if (!formData.cpf) {
      newErrors.cpf = 'O CPF deve ser preenchido';
    } else if (cpfLimpo.length !== 11) {
      newErrors.cpf = 'CPF deve ter 11 dígitos';
    }

    const telefoneLimpo = formData.telefone.replace(/\D/g, '');
    if (!formData.telefone) {
      newErrors.telefone = 'O telefone deve ser preenchido';
    } else if (telefoneLimpo.length < 10) {
      newErrors.telefone = 'Telefone deve ter no mínimo 10 dígitos';
    }

    if (!formData.dataNascimento) {
      newErrors.dataNascimento = 'A data de nascimento deve ser preenchida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep2()) {
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const cpfLimpo = formData.cpf.replace(/\D/g, '');
      const telefoneLimpo = formData.telefone.replace(/\D/g, '');

      const payload = {
        email: formData.email.trim(),
        senha: formData.senha,
        nome: formData.nome.trim(),
        cpf: cpfLimpo,
        telefone: telefoneLimpo,
        tipo: formData.tipo,
        dataNascimento: formData.dataNascimento
      };

      const response = await axios.post('http://localhost:8080/api/v1/usuario', payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      }
    } catch (error) {
      if (error.response?.status === 400) {
        if (error.response.data?.errors) {
          setErrors(error.response.data.errors);
        } else if (error.response.data?.message) {
          setErrors({ general: error.response.data.message });
        }
      } else {
        setErrors({ general: 'Erro ao realizar cadastro. Tente novamente.' });
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden">
        
        {/* Efeitos de luz */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-gradient-to-br from-green-500/10 via-emerald-600/10 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute -top-20 -right-40 w-[700px] h-[700px] bg-gradient-to-bl from-emerald-500/10 via-green-400/10 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="max-w-lg mx-auto">
            <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-12 text-center border border-green-500/20 shadow-2xl">
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full blur-2xl opacity-70"></div>
                <div className="relative p-6 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-full border border-green-500/30">
                  <CheckCircle className="w-16 h-16 text-green-400" />
                </div>
              </div>
              
              <h2 className="text-4xl font-bold bg-gradient-to-r from-green-300 via-emerald-200 to-green-300 bg-clip-text text-transparent mb-4">
                Conta Criada com Sucesso!
              </h2>
              
              <p className="text-blue-200 text-lg mb-8">
                Sua conta foi criada com sucesso. Em instantes você será redirecionado para a página de login.
              </p>
              
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-12 h-12 border-4 border-green-500/30 border-t-green-400 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 animate-ping rounded-full border-4 border-green-400/20"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden">
      
      {/* Efeitos de luz no background */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -top-20 -right-40 w-[700px] h-[700px] bg-gradient-to-bl from-blue-500/10 via-cyan-400/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-navy-800/20 via-blue-700/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <button
              onClick={() => router.back()}
              className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 mb-6"
            >
              <ArrowLeft className="w-4 h-4 text-blue-300 group-hover:text-cyan-300" />
              <span className="text-blue-200 group-hover:text-cyan-200">Voltar</span>
            </button>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-lg opacity-70"></div>
                  <div className="relative p-4 bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl border border-cyan-500/30 shadow-2xl">
                    <UserPlus className="w-8 h-8 text-cyan-300" />
                  </div>
                </div>
                
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent">
                    Criar Nova Conta
                  </h1>
                  <p className="text-blue-300/70 mt-2">
                    Junte-se à nossa comunidade de eventos
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-cyan-300 font-bold">Passo {step} de 2</div>
                  <div className="text-blue-300/70 text-sm">Complete seu cadastro</div>
                </div>
                <div className="w-32 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-500"
                    style={{ width: step === 1 ? '50%' : '100%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coluna Esquerda - Benefícios */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-xl">
                    <Sparkles className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Por que se cadastrar?</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-lg mt-0.5">
                      <span className="text-green-400 text-sm">🎯</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Eventos Exclusivos</p>
                      <p className="text-blue-300/70 text-sm">Acesso a eventos especiais</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-lg mt-0.5">
                      <span className="text-blue-400 text-sm">🔔</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Notificações</p>
                      <p className="text-blue-300/70 text-sm">Fique por dentro das novidades</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-lg mt-0.5">
                      <span className="text-purple-400 text-sm">💫</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Experiência Personalizada</p>
                      <p className="text-blue-300/70 text-sm">Recomendações baseadas em você</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Segurança */}
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-r from-green-500/20 to-emerald-600/20 rounded-xl">
                    <Shield className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Segurança</h3>
                    <p className="text-blue-300/70 text-sm">Seus dados estão protegidos</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-blue-200">Criptografia SSL</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-blue-200">Proteção de dados</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-blue-200">Senhas criptografadas</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna Central - Formulário */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20 shadow-2xl">
                {errors.general && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm border border-red-400/30 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-300" />
                    <p className="text-red-200">{errors.general}</p>
                  </div>
                )}

                <form onSubmit={step === 1 ? handleNextStep : handleSubmit}>
                  {step === 1 ? (
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-white mb-3">Informações Básicas</h2>
                        <p className="text-blue-300/70">Comece criando sua conta</p>
                      </div>

                      {/* Nome Completo */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-lg">
                            <User className="w-4 h-4 text-cyan-400" />
                          </div>
                          <label className="block text-sm font-semibold text-white">
                            Nome Completo *
                          </label>
                        </div>
                        <input
                          type="text"
                          name="nome"
                          value={formData.nome}
                          onChange={handleChange}
                          maxLength={150}
                          className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30 ${
                            errors.nome ? 'border-red-400/50' : 'border-blue-500/20'
                          }`}
                          placeholder="Digite seu nome completo"
                        />
                        {errors.nome && (
                          <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.nome}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-2 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-lg">
                            <Mail className="w-4 h-4 text-blue-400" />
                          </div>
                          <label className="block text-sm font-semibold text-white">
                            Email *
                          </label>
                        </div>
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
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-2 bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-lg">
                            <Lock className="w-4 h-4 text-purple-400" />
                          </div>
                          <label className="block text-sm font-semibold text-white">
                            Senha *
                          </label>
                        </div>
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

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="w-full group relative overflow-hidden mt-8"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40">
                          <span>Continuar</span>
                          <Sparkles className="w-4 h-4" />
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-white mb-3">Complete seu Perfil</h2>
                        <p className="text-blue-300/70">Algumas informações adicionais</p>
                      </div>

                      {/* Tipo de Usuário */}
                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="p-2 bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-lg">
                            <Award className="w-4 h-4 text-yellow-400" />
                          </div>
                          <label className="block text-lg font-semibold text-white">
                            Tipo de Conta
                          </label>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {userTypes.map((type) => (
                            <button
                              key={type.value}
                              type="button"
                              onClick={() => handleTypeSelect(type.value)}
                              className={`p-4 rounded-xl border transition-all duration-300 text-center ${
                                selectedType === type.value
                                  ? `bg-gradient-to-br ${type.color} border-cyan-500/50 shadow-lg`
                                  : 'bg-white/5 hover:bg-white/10 border-blue-500/10 hover:border-cyan-500/30'
                              }`}
                            >
                              <div className="text-2xl mb-2">{type.icon}</div>
                              <h4 className={`font-bold mb-1 ${
                                selectedType === type.value ? 'text-white' : 'text-blue-200'
                              }`}>
                                {type.label}
                              </h4>
                              <p className="text-xs text-blue-300/70">
                                {type.description}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* CPF */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-2 bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-lg">
                            <IdCard className="w-4 h-4 text-green-400" />
                          </div>
                          <label className="block text-sm font-semibold text-white">
                            CPF *
                          </label>
                        </div>
                        <input
                          type="text"
                          name="cpf"
                          value={formData.cpf}
                          onChange={handleChange}
                          maxLength={14}
                          className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30 ${
                            errors.cpf ? 'border-red-400/50' : 'border-blue-500/20'
                          }`}
                          placeholder="000.000.000-00"
                        />
                        {errors.cpf && (
                          <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.cpf}
                          </span>
                        )}
                      </div>

                      {/* Data de Nascimento */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-2 bg-gradient-to-r from-orange-500/10 to-amber-600/10 rounded-lg">
                            <Calendar className="w-4 h-4 text-orange-400" />
                          </div>
                          <label className="block text-sm font-semibold text-white">
                            Data de Nascimento *
                          </label>
                        </div>
                        <input
                          type="date"
                          name="dataNascimento"
                          value={formData.dataNascimento}
                          onChange={handleChange}
                          max={new Date().toISOString().split('T')[0]}
                          className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white ${
                            errors.dataNascimento ? 'border-red-400/50' : 'border-blue-500/20'
                          }`}
                        />
                        {formData.dataNascimento && (
                          <span className="text-blue-300 text-sm mt-2 block">
                            Idade: {calculateAge(formData.dataNascimento)} anos
                          </span>
                        )}
                        {errors.dataNascimento && (
                          <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.dataNascimento}
                          </span>
                        )}
                      </div>

                      {/* Telefone */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-2 bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-lg">
                            <Phone className="w-4 h-4 text-purple-400" />
                          </div>
                          <label className="block text-sm font-semibold text-white">
                            Telefone *
                          </label>
                        </div>
                        <input
                          type="text"
                          name="telefone"
                          value={formData.telefone}
                          onChange={handleChange}
                          maxLength={15}
                          className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30 ${
                            errors.telefone ? 'border-red-400/50' : 'border-blue-500/20'
                          }`}
                          placeholder="(00) 00000-0000"
                        />
                        {errors.telefone && (
                          <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.telefone}
                          </span>
                        )}
                      </div>

                      {/* Botões */}
                      <div className="flex gap-4 mt-8">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 px-4 py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors duration-300 border border-blue-500/20"
                        >
                          Voltar
                        </button>
                        
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-1 group relative overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                          <div className="relative flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                            {loading ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                <span>Criando Conta...</span>
                              </>
                            ) : (
                              <>
                                <UserPlus className="w-5 h-5" />
                                <span>Criar Minha Conta</span>
                              </>
                            )}
                          </div>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Login */}
                  <div className="text-center pt-6 border-t border-blue-500/20 mt-6">
                    <p className="text-blue-300">
                      Já tem uma conta?{' '}
                      <button
                        type="button"
                        onClick={() => router.push('/login')}
                        className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-300"
                      >
                        Faça login
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CadastroPage;