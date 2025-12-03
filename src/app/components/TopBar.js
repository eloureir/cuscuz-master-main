"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Plus, 
  LogIn, 
  Users, 
  CalendarDays, 
  Sparkles, 
  Menu, 
  X,
  Bell
} from 'lucide-react';

const TopBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/usuarios/listar', icon: Users, label: 'Usuários' },
    { href: '/evento/create', icon: Plus, label: 'Criar Evento' },
    { href: '/login', icon: LogIn, label: 'Entrar' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-gradient-to-b from-navy-900/95 to-navy-950/95 backdrop-blur-xl shadow-2xl border-b border-cyan-500/20'
            : 'bg-gradient-to-b from-navy-900/90 to-navy-950/90 backdrop-blur-lg border-b border-cyan-500/10'
        }`}
      >
        {/* Efeitos de luz no background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 rounded-full blur-3xl"></div>
          <div className="absolute -top-10 -right-20 w-48 h-48 bg-gradient-to-bl from-blue-500/5 to-cyan-400/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo - Lado Esquerdo */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500 opacity-70"></div>
                <div className="relative p-3 bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl border border-cyan-500/30 group-hover:border-cyan-500/50 transition-all duration-300 group-hover:scale-110 shadow-2xl">
                  <CalendarDays className="w-6 h-6 text-cyan-300 group-hover:text-cyan-200 transition-colors" />
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className="font-bold text-xl bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent">
                  EventFlow
                </span>
                <span className="text-xs text-cyan-400/70 font-medium tracking-wider">
                  EXPERIÊNCIAS ÚNICAS
                </span>
              </div>
            </Link>

            {/* Menu Central - Desktop */}
            <div className="hidden md:flex items-center gap-3">
              {/* Notificações */}
              <button className="relative p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 group">
                <Bell className="w-5 h-5 text-blue-300 group-hover:text-cyan-300" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  3
                </span>
              </button>

              {/* Link Listar Usuários */}
              <Link
                href="/usuarios/listar"
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 group ${
                  isScrolled
                    ? 'bg-white/5 text-white border border-blue-500/10 hover:bg-white/10 hover:border-cyan-500/30 hover:shadow-xl'
                    : 'bg-white/5 text-white border border-blue-500/10 hover:bg-white/10'
                }`}
              >
                <Users className="w-4 h-4 text-blue-300 group-hover:text-cyan-300 transition-colors" />
                <span>Usuários</span>
              </Link>

              {/* Botão Criar Evento */}
              <Link
                href="/evento/create"
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40">
                  <Plus className="w-4 h-4" />
                  <span>Criar Evento</span>
                  <Sparkles className="w-3 h-3 ml-1 animate-pulse" />
                </div>
              </Link>

              {/* Botão Entrar */}
              <Link
                href="/login"
                className="group relative"
              >
                <div className="absolute inset-0 bg-white/5 rounded-xl blur-sm group-hover:blur-md transition-all duration-300"></div>
                <div className="relative flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white border border-blue-500/20 hover:border-cyan-500/40 bg-white/5 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                  <LogIn className="w-4 h-4 text-blue-300 group-hover:text-cyan-300 transition-colors" />
                  <span>Entrar</span>
                </div>
              </Link>
            </div>

            {/* Botão Menu Mobile */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-cyan-300" />
              ) : (
                <Menu className="w-5 h-5 text-blue-300" />
              )}
            </button>
          </div>

          {/* Separador sutil */}
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
        </div>

        {/* Menu Mobile */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-gradient-to-b from-navy-800/95 to-navy-900/95 backdrop-blur-xl border-t border-cyan-500/20">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col gap-3">
                {/* Notificações Mobile */}
                <button className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 group">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-blue-300 group-hover:text-cyan-300" />
                    <span className="text-white font-medium">Notificações</span>
                  </div>
                  <span className="px-2 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full font-bold">
                    3
                  </span>
                </button>

                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-blue-500/10 hover:border-cyan-500/30 transition-all duration-300 group"
                  >
                    <link.icon className="w-5 h-5 text-blue-300 group-hover:text-cyan-300 transition-colors" />
                    <span className="text-white font-medium">{link.label}</span>
                  </Link>
                ))}
              </div>

              {/* Status do sistema no mobile */}
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-900/30 to-navy-900/30 border border-cyan-500/10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-cyan-300 font-medium">Sistema Online</span>
                </div>
                <p className="text-xs text-blue-300/70">Acesse eventos em tempo real</p>
              </div>
            </div>
          </div>
        )}

        {/* Indicador de status */}
        <div className="hidden md:block absolute bottom-0 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-900/40 to-navy-900/40 backdrop-blur-sm rounded-t-xl border border-cyan-500/10 border-b-0">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-cyan-300 font-medium">LIVE</span>
            </div>
            <span className="text-xs text-blue-300/60">|</span>
            <span className="text-xs text-blue-300">Eventos atualizados</span>
          </div>
        </div>
      </nav>

      {/* Espaço para a TopBar fixa */}
      <div className="h-20"></div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default TopBar;