import Expense from "./expense";

class ExpenseManager{
    #expenses: Array<Expense>;
    
    constructor(expenses: Array<Expense>){
        this.#expenses = expenses;
    }
    
    get expenses(){
        return this.#expenses;
    }
    
    addExpense(expense: Expense): void{
        if (this.#isExpenseDuplicate(expense))
            throw new Error("This expense already is in the list of expenses");
        this.#expenses.push(expense);
    }
    
    removeExpenses(expense: Expense): void{
        if (!this.#isExpenseDuplicate(expense))
            throw new Error("This expense is not in the list of expenses and thus cannot be removed");
        this.#expenses.filter((element) => element.id != expense.id ? true : false);
    }
    
    getExpense(id: string): Expense | null{
        this.#expenses.forEach((expense) => {
            if (expense.id == id)
                return expense;
        })
        return null;
    }
    
    #isExpenseDuplicate(targetExpense: Expense): boolean{
        this.#expenses.forEach((expense) => {
            if (expense.id == targetExpense.id)
                return true;
        })
        return false;
    }
}