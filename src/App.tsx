import { useEffect, useMemo } from "react";
import BudgeForm from "./Components/BudgeForm"
import { useBudget } from "./hooks/useBudget"
import BudgetTracker from "./Components/BudgetTracker";
import ExpenseModal from "./Components/ExpenseModal";
import ExpenseList from "./Components/ExpenseList";
import FilterByCategory from "./Components/FilterByCategory";

function App() {
  const { state } = useBudget();

  const isValidBudget = useMemo(() => state.budget > 0, [state.budget])

  useEffect(() => {
    localStorage.setItem('budget', state.budget.toString())
    localStorage.setItem('expenses', JSON.stringify(state.expense))
  }, [state])
  
  return (
    <div className="min-h-screen bg-gray-300">
      <header className="bg-blue-600 py-8 max-h-72">
        <h1 className="uppercase text-center font-black text-white text-4xl">Planificador de Gastos</h1>
      </header>

      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-lg mt-10 p-10 border border-gray-200">
        {isValidBudget ? <BudgetTracker /> : <BudgeForm />}
      </div>


      {isValidBudget && (
        <main className="max-w-3xl mx-auto py-10">
          <FilterByCategory/>
          <ExpenseList />
          <ExpenseModal />
        </main>
      )}
    </div>
  )
}
export default App
