import Entry from "./entry";
import Category from "./enums";

class Expense extends Entry{
    #category: Category;
    #paid: boolean;
    
    constructor(itemName: string, transactionAmount: number, transactionDate: Date, category: Category, paid: boolean){
        super(itemName, transactionAmount, transactionDate);
        this.#category = category;
        this.#paid = paid;
    }
    
    get category(){
        return this.#category;
    }
    set category(newCategory: Category){
        this.#category = newCategory;
    }
    
    get paid(){
        return this.#paid;
    }
    set paid(newPaidValue: boolean){
        this.#paid = newPaidValue;
    }
}

export default Expense;