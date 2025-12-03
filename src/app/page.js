"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, MapPin, Clock, ExternalLink, Star, Users, TrendingUp, Filter, ChevronRight, Sparkles, Trophy, Music, Camera } from 'lucide-react';

const EventosPage = () => {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('todos');

  useEffect(() => {
    const fetchEventos = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/v1/evento');
        setEventos(response.data);
        setLoading(false);
      } catch (err) {
        setError('Erro ao carregar eventos');
        setLoading(false);
        console.error('Erro:', err);
      }
    };

    fetchEventos();
  }, []);

  const formatarData = (dataString) => {
    return dataString;
  };

  const getDiasRestantes = (dataInicio) => {
    const hoje = new Date();
    const partesData = dataInicio.split(' ')[0].split('/');
    const dataEvento = new Date(partesData[2], partesData[1] - 1, partesData[0]);
    const diffTime = dataEvento - hoje;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const filtrarEventos = (tipo) => {
    if (tipo === 'todos') return eventos;
    return eventos.filter(evento => evento.tipo?.toLowerCase() === tipo);
  };

  const getTipoIcone = (tipo) => {
    switch(tipo?.toLowerCase()) {
      case 'musical': return <Music className="w-4 h-4" />;
      case 'esportivo': return <Trophy className="w-4 h-4" />;
      case 'cultural': return <Camera className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-32 w-32 border-4 border-transparent border-t-cyan-400 border-r-blue-500"></div>
          <div className="absolute inset-0 animate-ping rounded-full h-32 w-32 border-2 border-cyan-400/30"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-cyan-500/20">
          <p className="text-white text-xl">{error}</p>
        </div>
      </div>
    );
  }

  const eventosFiltrados = filtrarEventos(activeFilter);
  const eventoDestaque = eventosFiltrados[0];
  const outrosEventos = eventosFiltrados.slice(1);
  const totalEventos = eventos.length;
  const eventosProximos = eventos.filter(e => getDiasRestantes(e.dataInicio) <= 7).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden">
     
      {/* Efeitos de luz azul */}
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
      <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-blue-300 rounded-full animate-twinkle delay-500"></div>

      {/* Efeito de grade futurista */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(100,200,255,0.03)_0%,transparent_50%)]"></div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header com estatísticas */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-cyan-500/20">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-sm font-medium">Eventos em Tempo Real</span>
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
            Explore Eventos Incríveis
          </h1>
          <p className="text-xl text-blue-200/80 max-w-3xl mx-auto mb-10">
            Descubra experiências únicas e conecte-se com o que há de melhor na sua cidade
          </p>

          {/* Cards de estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <Calendar className="w-8 h-8 text-cyan-400" />
                <span className="text-sm text-blue-300 bg-blue-900/30 px-3 py-1 rounded-full">{totalEventos} eventos</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Total de Eventos</h3>
              <p className="text-blue-200/70 mt-2">Todos os eventos disponíveis</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="w-8 h-8 text-green-400" />
                <span className="text-sm text-green-300 bg-green-900/30 px-3 py-1 rounded-full">{eventosProximos} próximos</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Próxima Semana</h3>
              <p className="text-blue-200/70 mt-2">Eventos chegando em breve</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 text-purple-400" />
                <span className="text-sm text-purple-300 bg-purple-900/30 px-3 py-1 rounded-full">Diversos</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Para Todos</h3>
              <p className="text-blue-200/70 mt-2">Eventos de diferentes categorias</p>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Filtrar por Categoria</h2>
            </div>
            <span className="text-blue-300 text-sm">{eventosFiltrados.length} resultados</span>
          </div>
          
          <div className="flex flex-wrap gap-3 mb-8">
            {['todos', 'musical', 'esportivo', 'cultural'].map((tipo) => (
              <button
                key={tipo}
                onClick={() => setActiveFilter(tipo)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === tipo
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                    : 'bg-white/5 text-blue-200 hover:bg-white/10 border border-blue-500/10'
                }`}
              >
                {getTipoIcone(tipo)}
                <span className="capitalize">{tipo}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Evento em Destaque */}
        {eventoDestaque && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <h2 className="text-3xl font-bold text-white">Evento em Destaque</h2>
            </div>
            
            <div className="bg-gradient-to-br from-blue-900/40 via-navy-800/40 to-blue-900/40 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Imagem do Evento */}
                <div className="relative h-full min-h-[400px]">
                  {eventoDestaque.linkImagem ? (
                    <div className="relative w-full h-full">
                      <img
                        src={eventoDestaque.linkImagem}
                        alt={eventoDestaque.nome}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 via-transparent to-blue-900/40"></div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-cyan-900 to-blue-800 flex items-center justify-center">
                      <Calendar className="w-24 h-24 text-white/50" />
                    </div>
                  )}
                  
                  <div className="absolute top-6 left-6">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 backdrop-blur-sm">
                      <Sparkles className="w-4 h-4" />
                      <span className="font-bold">RECOMENDADO</span>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-6 left-6">
                    <div className="bg-black/40 backdrop-blur-md text-white px-4 py-3 rounded-2xl border border-white/10">
                      <div className="text-sm text-cyan-300 mb-1">Começa em</div>
                      <div className="text-2xl font-bold">{getDiasRestantes(eventoDestaque.dataInicio)} dias</div>
                    </div>
                  </div>
                </div>

                {/* Informações do Evento */}
                <div className="p-10">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      {getTipoIcone(eventoDestaque.tipo)}
                      <span className="text-cyan-300 font-medium capitalize">{eventoDestaque.tipo?.toLowerCase()}</span>
                    </div>
                    
                    <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                      {eventoDestaque.nome}
                    </h2>
                    
                    <p className="text-blue-200/80 text-lg mb-8 leading-relaxed">
                      {eventoDestaque.descricao}
                    </p>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="p-3 bg-cyan-500/10 rounded-xl">
                        <MapPin className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <div className="text-sm text-cyan-300 mb-1">Localização</div>
                        <div className="text-white font-medium">{eventoDestaque.local}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="p-3 bg-blue-500/10 rounded-xl">
                        <Calendar className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-sm text-blue-300 mb-1">Data de Início</div>
                        <div className="text-white font-medium">{formatarData(eventoDestaque.dataInicio)}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="p-3 bg-purple-500/10 rounded-xl">
                        <Clock className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <div className="text-sm text-purple-300 mb-1">Data Final</div>
                        <div className="text-white font-medium">{formatarData(eventoDestaque.dataFinal)}</div>
                      </div>
                    </div>
                  </div>

                  {eventoDestaque.linkEvento && (
                    <a
                      href={eventoDestaque.linkEvento}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-between w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
                    >
                      <span>Garantir Ingresso</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm opacity-80 group-hover:opacity-100 transition-opacity">Participar</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Outros Eventos */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Outros Eventos</h2>
              <p className="text-blue-300/70 mt-2">Descubra mais experiências incríveis</p>
            </div>
            <div className="text-blue-300">
              Mostrando <span className="text-white font-bold">{outrosEventos.length}</span> eventos
            </div>
          </div>
          
          {outrosEventos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {outrosEventos.map((evento) => (
                <div
                  key={evento.id}
                  className="group relative bg-gradient-to-b from-blue-900/30 to-navy-900/30 backdrop-blur-md rounded-3xl overflow-hidden border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-500 hover:scale-[1.02]"
                >
                  {/* Efeito de brilho no hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-500"></div>
                  
                  {/* Imagem do Evento */}
                  <div className="relative h-56 overflow-hidden">
                    {evento.linkImagem ? (
                      <>
                        <img
                          src={evento.linkImagem}
                          alt={evento.nome}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/40 to-transparent"></div>
                      </>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-cyan-900/50 to-blue-800/50 flex items-center justify-center">
                        <Calendar className="w-16 h-16 text-white/30" />
                      </div>
                    )}
                    
                    {/* Badge do Tipo */}
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm text-white px-3 py-2 rounded-full border border-white/10">
                        {getTipoIcone(evento.tipo)}
                        <span className="text-sm font-medium capitalize">{evento.tipo?.toLowerCase()}</span>
                      </div>
                    </div>
                    
                    {/* Contador de Dias */}
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-full border border-cyan-500/20">
                      <span className="text-sm font-bold">{getDiasRestantes(evento.dataInicio)} dias</span>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="p-6 relative">
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-cyan-100 transition-colors">
                      {evento.nome}
                    </h3>
                    
                    <p className="text-blue-200/70 text-sm mb-5 line-clamp-2">
                      {evento.descricao}
                    </p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                          <MapPin className="w-4 h-4 text-blue-300" />
                        </div>
                        <span className="text-blue-200 truncate">{evento.local}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-sm">
                        <div className="p-2 bg-cyan-500/10 rounded-lg">
                          <Calendar className="w-4 h-4 text-cyan-300" />
                        </div>
                        <span className="text-blue-200">{formatarData(evento.dataInicio)}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <div className="text-cyan-300">Disponível até</div>
                        <div className="text-white font-medium">{formatarData(evento.dataFinal)}</div>
                      </div>
                      
                      {evento.linkEvento && (
                        <a
                          href={evento.linkEvento}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 border border-cyan-500/20 hover:border-cyan-500/40 p-3 rounded-xl transition-all duration-300"
                        >
                          <ExternalLink className="w-4 h-4 text-cyan-300 group-hover/btn:text-cyan-200 group-hover/btn:scale-110 transition-all" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : eventosFiltrados.length === 0 ? (
            <div className="text-center py-16 bg-white/5 backdrop-blur-md rounded-3xl border border-blue-500/10">
              <div className="inline-flex p-4 bg-blue-500/10 rounded-full mb-6">
                <Calendar className="w-12 h-12 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Nenhum evento encontrado</h3>
              <p className="text-blue-300/70 max-w-md mx-auto">
                Não há eventos disponíveis nesta categoria no momento.
              </p>
            </div>
          ) : null}
        </div>

        {/* Footer da página */}
        <div className="text-center py-8 border-t border-blue-500/10">
          <p className="text-blue-400/60 text-sm">
            Atualizado em tempo real • {totalEventos} eventos disponíveis • Não perca as próximas experiências
          </p>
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

export default EventosPage;