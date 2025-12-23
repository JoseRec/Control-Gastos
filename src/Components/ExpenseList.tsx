import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";
import ExpenseDetail from "./ExpenseDetail";

export default function ExpenseList() {
  const { state } = useBudget();
  const filterExpense = state.currentCategory
    ? state.expense.filter((exp) => exp.category === state.currentCategory)
    : state.expense;
  const isEmpty = useMemo(() => filterExpense.length === 0, [state.expense]);
  return (
    <div className="mt-10 bg-white shadow-lg rounded-lg p-5 pt-1">
      {isEmpty ? (
        <p className="text-gray-600 text-2xl text-center font-bold p-5">
          No hay gastos aun...
        </p>
      ) : (
        <>
          <p className="text-gray-600 text-2xl font-bold my-5 ">
            Listado de Gastos
          </p>
          {filterExpense.map((expense) => (
            <ExpenseDetail key={expense.id} expense={expense} />
          ))}
        </>
      )}
    </div>
  );
}
