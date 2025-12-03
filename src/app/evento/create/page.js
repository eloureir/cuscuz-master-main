"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { 
  Calendar, 
  MapPin, 
  Link2, 
  Image, 
  ArrowLeft, 
  Save, 
  AlertCircle,
  Sparkles,
  Clock,
  Users,
  Tag,
  Globe,
  Upload,
  Eye,
  Plus
} from 'lucide-react';

const EventoCreatePage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    tipo: '',
    local: '',
    dataInicio: '',
    dataFinal: '',
    linkEvento: '',
    linkImagem: ''
  });
  const [previewImage, setPreviewImage] = useState('');

  const tiposEvento = [
    { value: 'CONGRESSO', label: 'Congressos e Conferências', icon: '🎤' },
    { value: 'TREINAMENTO', label: 'Treinamentos e Cursos', icon: '📚' },
    { value: 'WORKSHOP', label: 'Workshops e Palestras', icon: '💡' },
    { value: 'IMERSÃO', label: 'Imersões e Bootcamps', icon: '🚀' },
    { value: 'REUNIÃO', label: 'Reuniões Corporativas', icon: '🤝' },
    { value: 'HACKATON', label: 'Hackathons e Competições', icon: '💻' },
    { value: 'STARTUP', label: 'Eventos para Startups', icon: '🌟' },
    { value: 'OUTRO', label: 'Outros Eventos', icon: '🎉' }
  ];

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

    if (name === 'linkImagem') {
      setPreviewImage(value);
    }
  };

  const handleTipoClick = (tipoValue) => {
    setFormData(prev => ({
      ...prev,
      tipo: tipoValue
    }));
    if (errors.tipo) {
      setErrors(prev => ({
        ...prev,
        tipo: ''
      }));
    }
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const [date, time] = dateString.split(' ');
    const [day, month, year] = date.split('/');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${time}`;
  };

  const formatDateForBackend = (dateString) => {
    const [date, time] = dateString.split('T');
    const [year, month, day] = date.split('-');
    return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year} ${time}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const payload = {
        ...formData,
        dataInicio: formatDateForBackend(formData.dataInicio),
        dataFinal: formatDateForBackend(formData.dataFinal)
      };

      const response = await axios.post('http://localhost:8080/api/v1/evento', payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 201) {
        router.push('/');
      }
    } catch (error) {
      if (error.response?.status === 400 && error.response.data?.errors) {
        setErrors(error.response.data.errors);
      } else {
        setErrors({ general: 'Erro ao criar evento. Tente novamente.' });
      }
      console.error('Erro ao criar evento:', error);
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

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => router.back()}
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
                  <Calendar className="w-8 h-8 text-cyan-300" />
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent">
                  Criar Novo Evento
                </h1>
                <p className="text-blue-300/70 mt-2">
                  Preencha as informações abaixo para criar um evento incrível
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 group">
                <Eye className="w-4 h-4 text-blue-300 group-hover:text-cyan-300" />
                <span className="text-blue-200 group-hover:text-cyan-200">Visualizar</span>
              </button>
            </div>
          </div>

          {/* Progresso */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full animate-pulse"></div>
                <span className="text-cyan-300 font-medium">Criando evento</span>
              </div>
              <span className="text-blue-300 text-sm">Passo 1 de 1</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
            </div>
          </div>

          {/* Formulário */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coluna principal */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20 shadow-2xl">
                {errors.general && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm border border-red-400/30 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-300" />
                    <p className="text-red-200">{errors.general}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Nome do Evento */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-lg">
                        <Tag className="w-4 h-4 text-cyan-400" />
                      </div>
                      <label className="block text-lg font-semibold text-white">
                        Nome do Evento *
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
                      placeholder="Digite o nome do evento..."
                    />
                    <div className="flex justify-between mt-2">
                      {errors.nome && (
                        <span className="text-red-300 text-sm flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.nome}
                        </span>
                      )}
                      <span className="text-blue-300/50 text-sm ml-auto">
                        {formData.nome.length}/150 caracteres
                      </span>
                    </div>
                  </div>

                  {/* Descrição */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-lg">
                        <Globe className="w-4 h-4 text-blue-400" />
                      </div>
                      <label className="block text-lg font-semibold text-white">
                        Descrição do Evento *
                      </label>
                    </div>
                    <textarea
                      name="descricao"
                      value={formData.descricao}
                      onChange={handleChange}
                      maxLength={500}
                      rows={5}
                      className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30 resize-none ${
                        errors.descricao ? 'border-red-400/50' : 'border-blue-500/20'
                      }`}
                      placeholder="Descreva o evento de forma detalhada..."
                    />
                    <div className="flex justify-between mt-2">
                      {errors.descricao && (
                        <span className="text-red-300 text-sm flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.descricao}
                        </span>
                      )}
                      <span className="text-blue-300/50 text-sm ml-auto">
                        {formData.descricao.length}/500 caracteres
                      </span>
                    </div>
                  </div>

                  {/* Local */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-lg">
                        <MapPin className="w-4 h-4 text-purple-400" />
                      </div>
                      <label className="block text-lg font-semibold text-white">
                        Local do Evento *
                      </label>
                    </div>
                    <input
                      type="text"
                      name="local"
                      value={formData.local}
                      onChange={handleChange}
                      maxLength={150}
                      className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30 ${
                        errors.local ? 'border-red-400/50' : 'border-blue-500/20'
                      }`}
                      placeholder="Onde o evento acontecerá?"
                    />
                    <div className="flex justify-between mt-2">
                      {errors.local && (
                        <span className="text-red-300 text-sm flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.local}
                        </span>
                      )}
                      <span className="text-blue-300/50 text-sm ml-auto">
                        {formData.local.length}/150 caracteres
                      </span>
                    </div>
                  </div>

                  {/* Datas */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Data de Início */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-lg">
                          <Clock className="w-4 h-4 text-green-400" />
                        </div>
                        <label className="block text-sm font-semibold text-white">
                          Início *
                        </label>
                      </div>
                      <input
                        type="datetime-local"
                        name="dataInicio"
                        value={formData.dataInicio}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white ${
                          errors.dataInicio ? 'border-red-400/50' : 'border-blue-500/20'
                        }`}
                      />
                      {errors.dataInicio && (
                        <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.dataInicio}
                        </span>
                      )}
                    </div>

                    {/* Data Final */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 bg-gradient-to-r from-orange-500/10 to-amber-600/10 rounded-lg">
                          <Clock className="w-4 h-4 text-orange-400" />
                        </div>
                        <label className="block text-sm font-semibold text-white">
                          Término *
                        </label>
                      </div>
                      <input
                        type="datetime-local"
                        name="dataFinal"
                        value={formData.dataFinal}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 bg-white/5 backdrop-blur-sm border rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white ${
                          errors.dataFinal ? 'border-red-400/50' : 'border-blue-500/20'
                        }`}
                      />
                      {errors.dataFinal && (
                        <span className="text-red-300 text-sm mt-2 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.dataFinal}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Link do Evento */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-lg">
                          <Link2 className="w-4 h-4 text-cyan-400" />
                        </div>
                        <label className="block text-sm font-semibold text-white">
                          Link do Evento
                        </label>
                      </div>
                      <input
                        type="url"
                        name="linkEvento"
                        value={formData.linkEvento}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-white/5 backdrop-blur-sm border border-blue-500/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30"
                        placeholder="https://..."
                      />
                    </div>

                    {/* Link da Imagem */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 bg-gradient-to-r from-pink-500/10 to-rose-600/10 rounded-lg">
                          <Image className="w-4 h-4 text-pink-400" />
                        </div>
                        <label className="block text-sm font-semibold text-white">
                          Link da Imagem
                        </label>
                      </div>
                      <input
                        type="url"
                        name="linkImagem"
                        value={formData.linkImagem}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-white/5 backdrop-blur-sm border border-blue-500/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-white placeholder-blue-300/30"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  {/* Botão de Submit */}
                  <div className="flex justify-end pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="group relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                      <div className="relative flex items-center gap-3 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Criando Evento...</span>
                          </>
                        ) : (
                          <>
                            <Save className="w-5 h-5" />
                            <span>Criar Evento</span>
                            <Sparkles className="w-4 h-4" />
                          </>
                        )}
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Coluna lateral */}
            <div className="space-y-8">
              {/* Seção Tipo de Evento */}
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-gradient-to-r from-purple-500/10 to-violet-600/10 rounded-lg">
                    <Tag className="w-4 h-4 text-purple-400" />
                  </div>
                  <label className="block text-lg font-semibold text-white">
                    Tipo de Evento *
                  </label>
                </div>
                
                {errors.tipo && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-400/30 rounded-lg">
                    <span className="text-red-300 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.tipo}
                    </span>
                  </div>
                )}
                
                <div className="grid grid-cols-1 gap-3">
                  {tiposEvento.map((tipo) => (
                    <button
                      key={tipo.value}
                      type="button"
                      onClick={() => handleTipoClick(tipo.value)}
                      className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 text-left ${
                        formData.tipo === tipo.value
                          ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                          : 'bg-white/5 hover:bg-white/10 border-blue-500/10 hover:border-cyan-500/30'
                      }`}
                    >
                      <span className="text-xl">{tipo.icon}</span>
                      <div className="flex-1">
                        <span className={`font-medium ${
                          formData.tipo === tipo.value ? 'text-white' : 'text-blue-200'
                        }`}>
                          {tipo.label}
                        </span>
                      </div>
                      {formData.tipo === tipo.value && (
                        <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview da Imagem */}
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-gradient-to-r from-pink-500/10 to-rose-600/10 rounded-lg">
                      <Image className="w-4 h-4 text-pink-400" />
                    </div>
                    <label className="block text-sm font-semibold text-white">
                      Preview da Imagem
                    </label>
                  </div>
                  {previewImage && (
                    <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                      ✓ Disponível
                    </span>
                  )}
                </div>
                
                <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-blue-900/50 to-navy-900/50 border border-blue-500/20">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '';
                        e.target.parentElement.classList.add('flex', 'items-center', 'justify-center');
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6">
                      <div className="p-4 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-full mb-4">
                        <Upload className="w-8 h-8 text-blue-400/50" />
                      </div>
                      <p className="text-blue-300/50 text-center text-sm">
                        Adicione um link de imagem para visualizar aqui
                      </p>
                    </div>
                  )}
                </div>
                
                {!previewImage && (
                  <div className="mt-4 text-center">
                    <p className="text-blue-300/70 text-sm">
                      Recomendado: 16:9 • PNG, JPG, GIF
                    </p>
                  </div>
                )}
              </div>

              {/* Dicas Rápidas */}
              <div className="bg-gradient-to-br from-blue-900/40 via-navy-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-lg">
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                  </div>
                  <label className="block text-lg font-semibold text-white">
                    Dicas para Sucesso
                  </label>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-lg mt-0.5">
                      <span className="text-cyan-400 text-sm">1</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Nome Atraente</p>
                      <p className="text-blue-300/70 text-sm">Use um nome claro e chamativo</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-lg mt-0.5">
                      <span className="text-green-400 text-sm">2</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Descrição Detalhada</p>
                      <p className="text-blue-300/70 text-sm">Inclua todas as informações importantes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gradient-to-r from-purple-500/10 to-violet-600/10 rounded-lg mt-0.5">
                      <span className="text-purple-400 text-sm">3</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Imagem de Qualidade</p>
                      <p className="text-blue-300/70 text-sm">Use uma imagem nítida e relevante</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Informações de Ajuda */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-blue-500/10">
              <AlertCircle className="w-4 h-4 text-blue-300" />
              <span className="text-blue-300 text-sm">
                Campos marcados com * são obrigatórios
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventoCreatePage;