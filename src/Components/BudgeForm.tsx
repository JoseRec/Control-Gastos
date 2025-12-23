import { useMemo, useState } from "react"
import type { ChangeEvent, FormEvent } from "react"
import { useBudget } from "../hooks/useBudget";

export default function BudgeForm() {
    const [budget, setBudget] = useState(0);
    const {dispatch} = useBudget()

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBudget(e.target.valueAsNumber)
    }

    const isDisabled = useMemo( () =>  
        { return isNaN(budget)  || budget <= 0 } 
    ,[budget])


    const handleSumbit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch({type: 'add-budget', payload: {budget: budget}})
        console.log('Presupuesto añadido...')
    }

    return (
        <form className="space-y-5" onSubmit={handleSumbit}>
            <div className="flex flex-col space-y-5">
                <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">Definir Presupuesto</label>
                <input
                    id="budget"
                    name="budget"
                    type="number"
                    className="w-full bg-gray-300 border border-gray-900 p-2"
                    placeholder="Define tu presupuesto"
                    value={budget}
                    onChange={handleChange}
                />
            </div>

            <input
                type="submit"
                value='Definir presupuesto'
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 rounded-lg text-white font-black uppercase disabled:opacity-40"
                disabled={isDisabled}
            />
        </form>
    )
}
