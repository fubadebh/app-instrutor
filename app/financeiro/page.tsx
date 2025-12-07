"use client";

import Link from "next/link";
import { useApp } from "../../context/AppContext";

export default function FinanceiroPage() {
  const { aulas, alunos, removerAula } = useApp();

  const handleRemoverAula = (id: string, nomeAluno: string) => {
    if (window.confirm(`Tem certeza que deseja excluir a aula de "${nomeAluno}"?`)) {
      removerAula(id);
    }
  };

  // Calcular total faturamento (soma TODAS as aulas)
  const totalFaturamento = aulas.reduce((total, aula) => total + aula.valor, 0);

  // Calcular total pendente (soma apenas aulas com status 'Pendente')
  const totalPendente = aulas
    .filter((aula) => aula.statusPagamento === "Pendente")
    .reduce((total, aula) => total + aula.valor, 0);

  // Despesas (valor fixo por enquanto, pode ser expandido depois)
  const despesas = 1200.0;

  // Últimos pagamentos (aulas pagas, ordenadas por data)
  const ultimosPagamentos = aulas
    .filter((aula) => aula.statusPagamento === "Pago")
    .sort((a, b) => {
      const dataA = new Date(a.data).getTime();
      const dataB = new Date(b.data).getTime();
      return dataB - dataA; // Mais recente primeiro
    })
    .slice(0, 10); // Últimos 10

  // Formatar valor monetário
  const formatarMoeda = (valor: number) => {
    return valor.toFixed(2).replace(".", ",");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Cabeçalho */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold">Financeiro</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Botão Voltar */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
          >
            <span>←</span>
            <span>Voltar ao Painel</span>
          </Link>
        </div>

        {/* Cartões de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Faturamento do Mês */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Faturamento do Mês</h3>
              <span className="text-2xl">💰</span>
            </div>
            <p className="text-3xl font-bold">R$ {formatarMoeda(totalFaturamento)}</p>
            <p className="text-sm text-green-100 mt-1">Total Geral</p>
          </div>

          {/* A Receber */}
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg shadow-md p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">A Receber</h3>
              <span className="text-2xl">⏳</span>
            </div>
            <p className="text-3xl font-bold">R$ {formatarMoeda(totalPendente)}</p>
            <p className="text-sm text-yellow-100 mt-1">Pendente</p>
          </div>

          {/* Despesas */}
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-md p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Despesas</h3>
              <span className="text-2xl">📉</span>
            </div>
            <p className="text-3xl font-bold">R$ {formatarMoeda(despesas)}</p>
            <p className="text-sm text-red-100 mt-1">Este mês</p>
          </div>
        </div>

        {/* Últimos Pagamentos */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Últimos Pagamentos</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nome do Aluno
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Valor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Data
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {ultimosPagamentos.map((aula) => {
                    const aluno = alunos.find((a) => a.id === aula.alunoId);
                    const dataFormatada = new Date(aula.data).toLocaleDateString("pt-BR");
                    return (
                      <tr key={aula.id} className="hover:bg-gray-50 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {aluno?.nome || "Aluno não encontrado"}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-green-600">
                            R$ {formatarMoeda(aula.valor)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{dataFormatada}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => handleRemoverAula(aula.id, aluno?.nome || "Aluno não encontrado")}
                            className="text-red-600 hover:text-red-800 transition-colors duration-200"
                            title="Excluir aula"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

