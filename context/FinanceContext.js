import React, { createContext, useState } from "react";

export const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [salario, setSalario] = useState("0,00");
  const [despesas, setDespesas] = useState([]);
  const [investimentos, setInvestimentos] = useState([]);

  return (
    <FinanceContext.Provider
      value={{
        salario,
        setSalario,

        despesas,
        setDespesas,

        investimentos,
        setInvestimentos,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}