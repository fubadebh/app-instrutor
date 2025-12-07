"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../../context/AppContext";

export default function NovaAulaPage() {
  const router = useRouter();
  const { alunos, adicionarAula, adicionarAluno } = useApp();
  const [formData, setFormData] = useState({
    nomeAluno: "",
    data: "",
    hora: "",
    tipoAula: "",
    valor: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verificar se o aluno já existe
    let aluno = alunos.find((a) => a.nome.toLowerCase() === formData.nomeAluno.toLowerCase());

    let alunoId: string;

    // Se não existir, criar novo aluno
    if (!aluno) {
      alunoId = adicionarAluno({
        nome: formData.nomeAluno,
        categoria: "B", // Padrão, pode ser ajustado depois
        aulasRealizadas: 0,
        status: "Ativo",
      });
    } else {
      alunoId = aluno.id;
    }

    // Adicionar a aula
    adicionarAula({
      alunoId: alunoId,
      data: formData.data,
      hora: formData.hora,
      tipo: formData.tipoAula,
      valor: parseFloat(formData.valor),
      statusPagamento: "Pendente",
    });

    // Redirecionar para o painel
    router.push("/");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Cabeçalho */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold">Agendar Nova Aula</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Botão Cancelar */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
          >
            <span>←</span>
            <span>Cancelar</span>
          </Link>
        </div>

        {/* Formulário */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome do Aluno */}
              <div>
                <label htmlFor="nomeAluno" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Aluno
                </label>
                <input
                  type="text"
                  id="nomeAluno"
                  name="nomeAluno"
                  value={formData.nomeAluno}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200"
                  placeholder="Digite o nome do aluno"
                />
              </div>

              {/* Data e Hora */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="data" className="block text-sm font-medium text-gray-700 mb-2">
                    Data
                  </label>
                  <input
                    type="date"
                    id="data"
                    name="data"
                    value={formData.data}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200"
                  />
                </div>
                <div>
                  <label htmlFor="hora" className="block text-sm font-medium text-gray-700 mb-2">
                    Hora
                  </label>
                  <input
                    type="time"
                    id="hora"
                    name="hora"
                    value={formData.hora}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Tipo de Aula */}
              <div>
                <label htmlFor="tipoAula" className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de Aula
                </label>
                <select
                  id="tipoAula"
                  name="tipoAula"
                  value={formData.tipoAula}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200 bg-white"
                >
                  <option value="">Selecione o tipo de aula</option>
                  <option value="Prática de Rua">Prática de Rua</option>
                  <option value="Baliza">Baliza</option>
                  <option value="Estrada">Estrada</option>
                </select>
              </div>

              {/* Valor da Aula */}
              <div>
                <label htmlFor="valor" className="block text-sm font-medium text-gray-700 mb-2">
                  Valor da Aula
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">R$</span>
                  <input
                    type="number"
                    id="valor"
                    name="valor"
                    value={formData.valor}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200"
                    placeholder="0,00"
                  />
                </div>
              </div>

              {/* Botões */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/"
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium text-center hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancelar
                </Link>
                <button
                  type="submit"
                  className="flex-1 px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-lg"
                >
                  Agendar Aula
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

