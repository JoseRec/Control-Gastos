import type { Category, DraftExpense, Expense } from "../Types";
import { v4 as uuidv4 } from "UUID";

export type BudgetActions =
  | { type: "add-budget"; payload: { budget: number } }
  | { type: "show-modal" }
  | { type: "close-modal" }
  | { type: "add-expense"; payload: { expense: DraftExpense } }
  | { type: "remove-expense"; payload: { id: Expense["id"] } }
  | { type: "get-expense-by-id"; payload: { id: Expense["id"] } }
  | { type: "update-expense"; payload: { expense: Expense } }
  | { type: "reseet-app" }
  | { type: "add-filter-category", payload: {id: Category['id']}} ;


export type budgetState = {
  budget: number;
  modal: boolean;
  expense: Expense[];
  editingId: Expense["id"];
  currentCategory: Category['id'];
};

const initiaBudget = (): number => {
  const localStorageBudget = localStorage.getItem("budget");
  return localStorageBudget ? +localStorageBudget : 0;
};

const localStorageExpenses = (): Expense[] => {
  const localStorageExpenses = localStorage.getItem("expenses");
  return localStorageExpenses ? JSON.parse(localStorageExpenses) : [];
};

export const initialState: budgetState = {
  budget: initiaBudget(),
  modal: false,
  expense: localStorageExpenses(),
  editingId: "",
  currentCategory: ""
};

const createExpense = (draftExpense: DraftExpense): Expense => {
  return {
    ...draftExpense,
    id: uuidv4(),
  };
};

export const budgetReducer = (
  state: budgetState = initialState,
  actions: BudgetActions
) => {
  if (actions.type === "add-budget") {
    return {
      ...state,
      budget: actions.payload.budget,
    };
  }

  if (actions.type === "show-modal") {
    return {
      ...state,
      modal: true,
    };
  }

  if (actions.type === "close-modal") {
    return {
      ...state,
      modal: false,
      editingId: "",
    };
  }

  if (actions.type === "add-expense") {
    const expense = createExpense(actions.payload.expense);
    return {
      ...state,
      modal: false,
      expense: [...state.expense, expense],
    };
  }

  if (actions.type === "remove-expense") {
    return {
      ...state,
      expense: state.expense.filter((exp) => exp.id !== actions.payload.id),
    };
  }

  if (actions.type === "get-expense-by-id") {
    return {
      ...state,
      editingId: actions.payload.id,
      modal: true,
    };
  }

  if (actions.type === "update-expense") {
    return {
      ...state,
      expense: state.expense.map((exp) =>
        exp.id === actions.payload.expense.id ? actions.payload.expense : exp
      ),
      modal: false,
      editingId: "",
    };
  }

  if (actions.type === "reseet-app") {
    return {
      budget: 0,
      modal: false,
      expense: [],
      editingId: "",
      currentCategory: ""
    };
  }

  if(actions.type === 'add-filter-category'){
    return {
      ...state,
      currentCategory: actions.payload.id
    }
  }

  return state;
};
