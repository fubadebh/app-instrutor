"use client";

import Link from "next/link";
import { useApp } from "../context/AppContext";

export default function Home() {
  const { resetarDados } = useApp();

  const handleResetarDados = () => {
    if (confirm("Tem certeza que deseja resetar todos os dados? Esta ação não pode ser desfeita.")) {
      resetarDados();
      alert("Dados resetados com sucesso!");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Cabeçalho */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold">Painel do Instrutor</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Seção de Próxima Aula */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Próxima Aula</h2>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">👤</span>
                  <h3 className="text-2xl font-bold text-gray-800">João Silva</h3>
                </div>
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <span className="text-lg">🕐</span>
                  <p className="text-lg">14:30 - 16:00</p>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-lg">🚗</span>
                  <p className="text-lg">Aula Prática - Rua</p>
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg px-4 py-2">
                <p className="text-sm font-medium text-blue-600">Hoje</p>
              </div>
            </div>
          </div>
        </section>

        {/* Grade de Atalhos Rápidos */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Atalhos Rápidos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Nova Aula */}
            <Link
              href="/nova-aula"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-blue-300 group"
            >
              <div className="flex flex-col items-center text-center">
                <span className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">➕</span>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Nova Aula</h3>
                <p className="text-sm text-gray-600">Agendar uma nova aula</p>
              </div>
            </Link>

            {/* Meus Alunos */}
            <Link
              href="/alunos"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-blue-300 group"
            >
              <div className="flex flex-col items-center text-center">
                <span className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">👥</span>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Meus Alunos</h3>
                <p className="text-sm text-gray-600">Gerenciar alunos</p>
              </div>
            </Link>

            {/* Financeiro */}
            <Link
              href="/financeiro"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-blue-300 group"
            >
              <div className="flex flex-col items-center text-center">
                <span className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">💰</span>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Financeiro</h3>
                <p className="text-sm text-gray-600">Controle financeiro</p>
              </div>
            </Link>
          </div>
        </section>
      </div>

      {/* Rodapé com botão de Resetar Dados */}
      <footer className="mt-12 border-t border-gray-200 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={handleResetarDados}
            className="text-sm text-gray-500 hover:text-red-600 transition-colors duration-200"
          >
            🔄 Resetar Dados
          </button>
        </div>
      </footer>
    </main>
  );
}
