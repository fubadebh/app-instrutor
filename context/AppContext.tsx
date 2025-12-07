"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

// Tipos
export interface Aluno {
  id: string;
  nome: string;
  categoria: "A" | "B";
  aulasRealizadas: number;
  status: "Ativo" | "Aprovado";
}

export interface Aula {
  id: string;
  alunoId: string;
  data: string; // formato: YYYY-MM-DD
  hora: string; // formato: HH:mm
  tipo: string;
  valor: number;
  statusPagamento: "Pago" | "Pendente";
}

interface AppContextType {
  alunos: Aluno[];
  aulas: Aula[];
  adicionarAluno: (aluno: Omit<Aluno, "id">) => string; // Retorna o ID do aluno criado
  adicionarAula: (aula: Omit<Aula, "id">) => void;
  removerAluno: (id: string) => void;
  removerAula: (id: string) => void;
  resetarDados: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Dados iniciais fictícios
const alunosIniciais: Aluno[] = [
  {
    id: "1",
    nome: "João Silva",
    categoria: "B",
    aulasRealizadas: 25,
    status: "Ativo",
  },
  {
    id: "2",
    nome: "Maria Santos",
    categoria: "A",
    aulasRealizadas: 18,
    status: "Ativo",
  },
  {
    id: "3",
    nome: "Pedro Oliveira",
    categoria: "B",
    aulasRealizadas: 40,
    status: "Aprovado",
  },
  {
    id: "4",
    nome: "Ana Costa",
    categoria: "B",
    aulasRealizadas: 32,
    status: "Ativo",
  },
  {
    id: "5",
    nome: "Carlos Ferreira",
    categoria: "A",
    aulasRealizadas: 15,
    status: "Ativo",
  },
];

const aulasIniciais: Aula[] = [
  {
    id: "1",
    alunoId: "1",
    data: "2024-01-15",
    hora: "14:30",
    tipo: "Prática de Rua",
    valor: 150.0,
    statusPagamento: "Pago",
  },
  {
    id: "2",
    alunoId: "2",
    data: "2024-01-14",
    hora: "10:00",
    tipo: "Baliza",
    valor: 120.0,
    statusPagamento: "Pago",
  },
  {
    id: "3",
    alunoId: "3",
    data: "2024-01-13",
    hora: "16:00",
    tipo: "Estrada",
    valor: 180.0,
    statusPagamento: "Pago",
  },
  {
    id: "4",
    alunoId: "4",
    data: "2024-01-12",
    hora: "09:00",
    tipo: "Prática de Rua",
    valor: 150.0,
    statusPagamento: "Pago",
  },
  {
    id: "5",
    alunoId: "5",
    data: "2024-01-20",
    hora: "15:00",
    tipo: "Prática de Rua",
    valor: 130.0,
    statusPagamento: "Pendente",
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar dados do localStorage quando o app carregar
  useEffect(() => {
    if (typeof window !== "undefined") {
      const alunosSalvos = localStorage.getItem("driving-instructor-alunos");
      const aulasSalvas = localStorage.getItem("driving-instructor-aulas");

      if (alunosSalvos) {
        try {
          setAlunos(JSON.parse(alunosSalvos));
        } catch (error) {
          console.error("Erro ao carregar alunos do localStorage:", error);
          setAlunos(alunosIniciais);
        }
      } else {
        setAlunos(alunosIniciais);
      }

      if (aulasSalvas) {
        try {
          setAulas(JSON.parse(aulasSalvas));
        } catch (error) {
          console.error("Erro ao carregar aulas do localStorage:", error);
          setAulas(aulasIniciais);
        }
      } else {
        setAulas(aulasIniciais);
      }

      setIsLoaded(true);
    }
  }, []);

  // Salvar alunos no localStorage sempre que mudarem
  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      localStorage.setItem("driving-instructor-alunos", JSON.stringify(alunos));
    }
  }, [alunos, isLoaded]);

  // Salvar aulas no localStorage sempre que mudarem
  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      localStorage.setItem("driving-instructor-aulas", JSON.stringify(aulas));
    }
  }, [aulas, isLoaded]);

  const adicionarAluno = (aluno: Omit<Aluno, "id">): string => {
    const novoAluno: Aluno = {
      ...aluno,
      id: Date.now().toString(),
    };
    setAlunos((prevAlunos) => [...prevAlunos, novoAluno]);
    return novoAluno.id;
  };

  const adicionarAula = (aula: Omit<Aula, "id">) => {
    const novaAula: Aula = {
      ...aula,
      id: Date.now().toString(),
    };
    setAulas((prevAulas) => [...prevAulas, novaAula]);

    // Atualizar contador de aulas realizadas do aluno
    setAlunos((prevAlunos) =>
      prevAlunos.map((aluno) =>
        aluno.id === aula.alunoId
          ? { ...aluno, aulasRealizadas: aluno.aulasRealizadas + 1 }
          : aluno
      )
    );
  };

  const removerAluno = (id: string) => {
    setAlunos((prevAlunos) => prevAlunos.filter((aluno) => aluno.id !== id));
  };

  const removerAula = (id: string) => {
    setAulas((prevAulas) => {
      const aulaRemovida = prevAulas.find((aula) => aula.id === id);
      if (aulaRemovida) {
        // Atualizar contador de aulas realizadas do aluno ao remover a aula
        setAlunos((prevAlunos) =>
          prevAlunos.map((aluno) =>
            aluno.id === aulaRemovida.alunoId && aluno.aulasRealizadas > 0
              ? { ...aluno, aulasRealizadas: aluno.aulasRealizadas - 1 }
              : aluno
          )
        );
      }
      return prevAulas.filter((aula) => aula.id !== id);
    });
  };

  const resetarDados = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("driving-instructor-alunos");
      localStorage.removeItem("driving-instructor-aulas");
      setAlunos(alunosIniciais);
      setAulas(aulasIniciais);
    }
  };

  return (
    <AppContext.Provider
      value={{
        alunos,
        aulas,
        adicionarAluno,
        adicionarAula,
        removerAluno,
        removerAula,
        resetarDados,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp deve ser usado dentro de um AppProvider");
  }
  return context;
}

