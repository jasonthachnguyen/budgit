import Entry from "./entry";

class Income extends Entry{
    #amountSaved: number;
    #saved: boolean;
    constructor(itemName: string, transactionAmount: number, transactionDate: Date, amountSaved: number, saved: boolean){
        super(itemName, transactionAmount, transactionDate);
        this.#amountSaved = amountSaved;
        this.#saved = saved;
    }
    
    get amountSaved(){
        return this.#amountSaved;
    }
    set amountSaved(newAmountSaved: number){
        if (newAmountSaved < 0)
            throw new Error("Amount saved cannot be less than zero");
        this.#amountSaved = newAmountSaved;
    }
    
    get saved(){
        return this.#saved;
    }
    set saved(newSaved: boolean){
        this.#saved = newSaved;
    }
}

export default Income;