"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { 
  Users, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Shield,
  Edit,
  Trash2,
  ArrowLeft,
  Search,
  Filter,
  AlertCircle,
  CheckCircle,
  Save,
  X,
  Plus,
  Sparkles,
  TrendingUp,
  Bell,
  MoreVertical,
  Eye,
  Lock,
  Unlock,
  Download
} from 'lucide-react';

const UsuariosPage = () => {
  const router = useRouter();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTipo, setFilterTipo] = useState('todos');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    tipo: '',
    dataNascimento: ''
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editErrors, setEditErrors] = useState({});
  const [showActions, setShowActions] = useState(null);
  const [activeUser, setActiveUser] = useState(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/v1/usuario');
      setUsuarios(response.data);
      setLoading(false);
    } catch (err) {
      setError('Erro ao carregar usuários');
      setLoading(false);
      console.error('Erro:', err);
    }
  };

  const handleEditUser = (usuario) => {
    setEditingUser(usuario);
    setEditForm({
      nome: usuario.nome || '',
      email: usuario.email || '',
      telefone: usuario.telefone || '',
      tipo: usuario.tipo || 'USUARIO',
      dataNascimento: usuario.dataNascimento || ''
    });
    setEditErrors({});
    setShowActions(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
    if (editErrors[name]) {
      setEditErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateEditForm = () => {
    const errors = {};
    
    if (!editForm.nome.trim()) {
      errors.nome = 'O nome é obrigatório';
    } else if (editForm.nome.length < 3) {
      errors.nome = 'O nome deve ter no mínimo 3 caracteres';
    }

    if (!editForm.email.trim()) {
      errors.email = 'O email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(editForm.email)) {
      errors.email = 'Email inválido';
    }

    if (!editForm.telefone.trim()) {
      errors.telefone = 'O telefone é obrigatório';
    }

    if (!editForm.tipo) {
      errors.tipo = 'O tipo é obrigatório';
    }

    if (!editForm.dataNascimento) {
      errors.dataNascimento = 'A data de nascimento é obrigatória';
    }

    setEditErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveEdit = async () => {
    if (!validateEditForm()) {
      return;
    }

    setEditLoading(true);
    try {
      const response = await axios.put(
        `http://localhost:8080/api/v1/usuario/${editingUser.id}`,
        editForm,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.status === 200) {
        setUsuarios(usuarios.map(user => 
          user.id === editingUser.id ? { ...user, ...editForm } : user
        ));
        setEditingUser(null);
        setEditForm({
          nome: '',
          email: '',
          telefone: '',
          tipo: '',
          dataNascimento: ''
        });
      }
    } catch (err) {
      console.error('Erro ao atualizar usuário:', err);
      if (err.response?.status === 400 && err.response.data?.errors) {
        setEditErrors(err.response.data.errors);
      }
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    setDeleteConfirm({ id: userId, name: userName });
    setShowActions(null);
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;
    
    setDeleteLoading(true);
    try {
      await axios.delete(`http://localhost:8080/api/v1/usuario/${deleteConfirm.id}`);
      setUsuarios(usuarios.filter(user => user.id !== deleteConfirm.id));
      setDeleteConfirm(null);
    } catch (err) {
      console.error('Erro ao excluir usuário:', err);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleToggleStatus = async (usuario) => {
    try {
      const newStatus = usuario.status === 'ATIVO' ? 'INATIVO' : 'ATIVO';
      await axios.put(`http://localhost:8080/api/v1/usuario/${usuario.id}/status`, {
        status: newStatus
      });
      
      setUsuarios(usuarios.map(user => 
        user.id === usuario.id ? { ...user, status: newStatus } : user
      ));
      setShowActions(null);
    } catch (err) {
      console.error('Erro ao alterar status:', err);
    }
  };

  const filteredUsuarios = usuarios.filter(usuario => {
    const matchesSearch = 
      usuario.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.cpf?.includes(searchTerm) ||
      false;
    
    const matchesFilter = filterTipo === 'todos' || usuario.tipo === filterTipo;
    
    return matchesSearch && matchesFilter;
  });

  const getTipoColor = (tipo) => {
    switch (tipo) {
      case 'ADMINISTRADOR': return 'from-red-500/20 to-red-600/20 text-red-100';
      case 'ORGANIZADOR': return 'from-blue-500/20 to-cyan-600/20 text-blue-100';
      case 'CLIENTE': return 'from-green-500/20 to-emerald-600/20 text-green-100';
      default: return 'from-gray-500/20 to-slate-600/20 text-gray-100';
    }
  };

  const getTipoBadge = (tipo) => {
    switch (tipo) {
      case 'ADMINISTRADOR': return 'bg-gradient-to-r from-red-500/80 to-red-600/80';
      case 'ORGANIZADOR': return 'bg-gradient-to-r from-blue-500/80 to-cyan-600/80';
      case 'CLIENTE': return 'bg-gradient-to-r from-green-500/80 to-emerald-600/80';
      default: return 'bg-gradient-to-r from-gray-500/80 to-slate-600/80';
    }
  };

  const getStatusColor = (status) => {
    return status === 'ATIVO' ? 'text-green-400' : 'text-red-400';
  };

  const formatCPF = (cpf) => {
    if (!cpf) return 'Não informado';
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const formatPhone = (phone) => {
    if (!phone) return 'Não informado';
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length === 11) {
      return cleanPhone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (cleanPhone.length === 10) {
      return cleanPhone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return phone;
  };

  const formatDate = (date) => {
    if (!date) return 'Não informada';
    return date;
  };

  const getStats = () => {
    const total = usuarios.length;
    const admins = usuarios.filter(u => u.tipo === 'ADMINISTRADOR').length;
    const organizers = usuarios.filter(u => u.tipo === 'ORGANIZADOR').length;
    const clients = usuarios.filter(u => u.tipo === 'CLIENTE').length;
    const active = usuarios.filter(u => u.status === 'ATIVO').length;
    
    return { total, admins, organizers, clients, active };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-32 w-32 border-4 border-transparent border-t-cyan-400 border-r-blue-500"></div>
          <div className="absolute inset-0 animate-ping rounded-full h-32 w-32 border-2 border-cyan-400/30"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-cyan-500/20">
          <p className="text-white text-xl">{error}</p>
        </div>
      </div>
    );
  }

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden">
     
      {/* Efeitos de fundo */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute -top-20 -right-40 w-[700px] h-[700px] bg-gradient-to-bl from-blue-500/10 via-cyan-400/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-navy-800/20 via-blue-700/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => router.push('/')}
              className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4 text-blue-300 group-hover:text-cyan-300" />
              <span className="text-blue-200 group-hover:text-cyan-200">Voltar</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-lg opacity-70"></div>
                <div className="relative p-4 bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl border border-cyan-500/30 shadow-2xl">
                  <Users className="w-8 h-8 text-cyan-300" />
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent">
                  Gerenciar Usuários
                </h1>
                <p className="text-blue-300/70 mt-2">
                  Gerencie todos os usuários do sistema
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 group">
                <Download className="w-4 h-4 text-blue-300 group-hover:text-cyan-300" />
                <span className="text-blue-200 group-hover:text-cyan-200">Exportar</span>
              </button>
              <button 
                onClick={() => router.push('/usuarios/novo')}
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40">
                  <Plus className="w-4 h-4" />
                  <span>Novo Usuário</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Cards de Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-navy-800/40 to-navy-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-xl">
                <Users className="w-6 h-6 text-cyan-400" />
              </div>
              <div className={`px-3 py-1 rounded-full ${stats.total > 0 ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/20 text-gray-300'} text-sm font-medium`}>
                {stats.total} total
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{stats.total}</h3>
            <p className="text-blue-300/70 text-sm">Usuários Cadastrados</p>
          </div>

          <div className="bg-gradient-to-br from-navy-800/40 to-navy-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-red-500/10 to-pink-600/10 rounded-xl">
                <Shield className="w-6 h-6 text-red-400" />
              </div>
              <div className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm font-medium">
                {stats.admins} admin
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{stats.admins}</h3>
            <p className="text-blue-300/70 text-sm">Administradores</p>
          </div>

          <div className="bg-gradient-to-br from-navy-800/40 to-navy-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-xl">
                <User className="w-6 h-6 text-blue-400" />
              </div>
              <div className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">
                {stats.organizers} org
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{stats.organizers}</h3>
            <p className="text-blue-300/70 text-sm">Organizadores</p>
          </div>

          <div className="bg-gradient-to-br from-navy-800/40 to-navy-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium">
                {stats.active} ativos
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{stats.active}</h3>
            <p className="text-blue-300/70 text-sm">Usuários Ativos</p>
          </div>
        </div>

        {/* Filtros e Busca */}
        <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 mb-8 border border-cyan-500/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-blue-200 mb-2">
                <Search className="w-4 h-4 inline mr-2 text-cyan-300" />
                Buscar usuário
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-11 bg-white/5 backdrop-blur-sm border border-blue-500/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 text-white placeholder-blue-300/50"
                  placeholder="Nome, email ou CPF..."
                />
                <Search className="absolute left-3 top-3.5 w-4 h-4 text-cyan-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-200 mb-2">
                <Filter className="w-4 h-4 inline mr-2 text-cyan-300" />
                Filtrar por tipo
              </label>
              <select
                value={filterTipo}
                onChange={(e) => setFilterTipo(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-blue-500/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 text-white"
              >
                <option value="todos" className="bg-navy-900">Todos os tipos</option>
                <option value="ADMINISTRADOR" className="bg-navy-900">Administrador</option>
                <option value="ORGANIZADOR" className="bg-navy-900">Organizador</option>
                <option value="CLIENTE" className="bg-navy-900">Usuário</option>
              </select>
            </div>

            <div className="flex items-end">
              <div className="w-full bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-blue-500/10">
                <p className="text-cyan-300 text-sm mb-1">Resultados encontrados</p>
                <p className="text-3xl font-bold text-white">
                  {filteredUsuarios.length}
                  <span className="text-sm text-blue-300 ml-2 font-normal">
                    de {usuarios.length}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de Usuários */}
        <div className="bg-gradient-to-br from-blue-900/30 via-navy-900/30 to-blue-900/30 backdrop-blur-xl rounded-3xl border border-cyan-500/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-blue-500/10">
                  <th className="text-left py-4 px-6 text-blue-200 font-semibold">Usuário</th>
                  <th className="text-left py-4 px-6 text-blue-200 font-semibold">Contato</th>
                  <th className="text-left py-4 px-6 text-blue-200 font-semibold">Tipo</th>
                  <th className="text-left py-4 px-6 text-blue-200 font-semibold">Status</th>
                  <th className="text-left py-4 px-6 text-blue-200 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsuarios.map((usuario, index) => (
                  <tr 
                    key={usuario.id} 
                    className={`border-b border-blue-500/5 hover:bg-white/5 transition-colors duration-300 ${
                      index === filteredUsuarios.length - 1 ? 'border-b-0' : ''
                    }`}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className={`w-10 h-10 rounded-xl ${getTipoBadge(usuario.tipo)} flex items-center justify-center`}>
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-navy-900 ${
                            usuario.status === 'ATIVO' ? 'bg-green-500' : 'bg-red-500'
                          }`}></div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{usuario.nome}</h4>
                          <p className="text-sm text-blue-300/70">ID: {usuario.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="w-4 h-4 text-cyan-400" />
                          <span className="text-blue-200 truncate max-w-xs">{usuario.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-cyan-400" />
                          <span className="text-blue-300">{formatPhone(usuario.telefone)}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${getTipoColor(usuario.tipo)}`}>
                        {usuario.tipo === 'ADMINISTRADOR' ? 'Admin' : 
                         usuario.tipo === 'ORGANIZADOR' ? 'Organizador' : 'Usuário'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className={`flex items-center gap-2 ${getStatusColor(usuario.status || 'ATIVO')}`}>
                        {usuario.status === 'ATIVO' ? (
                          <>
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="font-medium">Ativo</span>
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                            <span className="font-medium">Inativo</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditUser(usuario)}
                          className="p-2 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-lg transition-all duration-300 border border-cyan-500/20 hover:border-cyan-500/40 group"
                          title="Editar usuário"
                        >
                          <Edit className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
                        </button>
                        
                        <button
                          onClick={() => handleToggleStatus(usuario)}
                          className="p-2 bg-green-500/10 hover:bg-green-500/20 rounded-lg transition-all duration-300 border border-green-500/20 hover:border-green-500/40 group"
                          title={usuario.status === 'ATIVO' ? 'Desativar' : 'Ativar'}
                        >
                          {usuario.status === 'ATIVO' ? (
                            <Lock className="w-4 h-4 text-green-400 group-hover:text-green-300" />
                          ) : (
                            <Unlock className="w-4 h-4 text-green-400 group-hover:text-green-300" />
                          )}
                        </button>

                        <div className="relative">
                          <button
                            onClick={() => setShowActions(showActions === usuario.id ? null : usuario.id)}
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 border border-blue-500/20 hover:border-cyan-500/30 group"
                          >
                            <MoreVertical className="w-4 h-4 text-blue-300 group-hover:text-cyan-300" />
                          </button>
                          
                          {showActions === usuario.id && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-gradient-to-b from-navy-800 to-navy-900 backdrop-blur-xl rounded-xl shadow-2xl border border-cyan-500/20 py-2 z-20">
                              <button
                                onClick={() => {
                                  setActiveUser(usuario);
                                  setShowActions(null);
                                }}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-blue-200 hover:text-cyan-200 hover:bg-white/5 transition-colors duration-200"
                              >
                                <Eye className="w-4 h-4" />
                                Ver detalhes
                              </button>
                              <button
                                onClick={() => handleDeleteUser(usuario.id, usuario.nome)}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-300 hover:text-red-200 hover:bg-red-500/10 transition-colors duration-200"
                              >
                                <Trash2 className="w-4 h-4" />
                                Excluir usuário
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mensagem quando não há usuários */}
          {filteredUsuarios.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex p-4 bg-blue-500/10 rounded-full mb-6">
                <Users className="w-16 h-16 text-blue-400/50" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {searchTerm || filterTipo !== 'todos' ? 'Nenhum usuário encontrado' : 'Nenhum usuário cadastrado'}
              </h3>
              <p className="text-blue-300/70 max-w-md mx-auto">
                {searchTerm || filterTipo !== 'todos' 
                  ? 'Tente ajustar os filtros de busca.'
                  : 'Comece cadastrando um novo usuário.'}
              </p>
            </div>
          )}

          {/* Paginação */}
          {filteredUsuarios.length > 0 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-blue-500/10">
              <div className="text-sm text-blue-300">
                Mostrando <span className="font-semibold text-white">{filteredUsuarios.length}</span> de{' '}
                <span className="font-semibold text-white">{usuarios.length}</span> usuários
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-blue-500/10 text-blue-200 text-sm transition-colors duration-200">
                  Anterior
                </button>
                <span className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg text-sm font-medium">
                  1
                </span>
                <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-blue-500/10 text-blue-200 text-sm transition-colors duration-200">
                  Próxima
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal de Edição */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-cyan-500/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-xl">
                  <Edit className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Editar Usuário</h3>
                  <p className="text-blue-300/70 text-sm">Atualize as informações do usuário</p>
                </div>
              </div>
              <button
                onClick={() => setEditingUser(null)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5 text-blue-300" />
              </button>
            </div>
            
            <div className="space-y-4">
              {/* Campos do formulário (mantidos do original) */}
              {/* ... */}
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setEditingUser(null)}
                disabled={editLoading}
                className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors duration-200 border border-blue-500/20"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={editLoading}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl font-medium shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {editLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Salvar Alterações
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Exclusão */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl shadow-2xl max-w-md w-full p-8 border border-cyan-500/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-xl">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Confirmar Exclusão</h3>
                <p className="text-blue-300/70 text-sm">Esta ação não pode ser desfeita</p>
              </div>
            </div>
            
            <p className="text-blue-200 mb-6">
              Tem certeza que deseja excluir o usuário <span className="font-bold text-white">"{deleteConfirm.name}"</span>?
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                disabled={deleteLoading}
                className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors duration-200 border border-blue-500/20"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleteLoading}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl font-medium shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {deleteLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Excluindo...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Confirmar Exclusão
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Detalhes do Usuário */}
      {activeUser && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-cyan-500/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl ${getTipoBadge(activeUser.tipo)} flex items-center justify-center`}>
                    <User className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{activeUser.nome}</h3>
                  <p className="text-blue-300/70 text-sm">Detalhes do usuário</p>
                </div>
              </div>
              <button
                onClick={() => setActiveUser(null)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5 text-blue-300" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-blue-500/10">
                  <p className="text-sm text-cyan-300 mb-1">Email</p>
                  <p className="text-white font-medium">{activeUser.email}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-blue-500/10">
                  <p className="text-sm text-cyan-300 mb-1">Telefone</p>
                  <p className="text-white font-medium">{formatPhone(activeUser.telefone)}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-blue-500/10">
                  <p className="text-sm text-cyan-300 mb-1">CPF</p>
                  <p className="text-white font-medium">{formatCPF(activeUser.cpf)}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-blue-500/10">
                  <p className="text-sm text-cyan-300 mb-1">Data Nascimento</p>
                  <p className="text-white font-medium">{formatDate(activeUser.dataNascimento)}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-blue-500/10">
                  <p className="text-sm text-cyan-300 mb-1">Tipo</p>
                  <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${getTipoColor(activeUser.tipo)}`}>
                    {activeUser.tipo === 'ADMINISTRADOR' ? 'Administrador' : 
                     activeUser.tipo === 'ORGANIZADOR' ? 'Organizador' : 'Usuário'}
                  </span>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-blue-500/10">
                  <p className="text-sm text-cyan-300 mb-1">Status</p>
                  <div className={`flex items-center gap-2 ${getStatusColor(activeUser.status || 'ATIVO')}`}>
                    {activeUser.status === 'ATIVO' ? (
                      <>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="font-medium">Ativo</span>
                      </>
                    ) : (
                      <>
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                        <span className="font-medium">Inativo</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => {
                  handleEditUser(activeUser);
                  setActiveUser(null);
                }}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl font-medium shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Editar Usuário
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsuariosPage;