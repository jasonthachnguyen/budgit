import Category from "./enums"; 

class Entry{
    #itemName: string;
    #transactionAmount: number;
    #transactionDate: Date;
    #id: string = crypto.randomUUID();

    constructor(itemName: string, transactionAmount: number, transactionDate: Date){
        this.#itemName = itemName;
        this.#transactionAmount = transactionAmount;
        this.#transactionDate = transactionDate;
    }
    
    get itemName(){
        return this.#itemName;
    }
    set itemName(newItemName: string){
        //Validate data here 
        this.#itemName = newItemName;
    }
    
    get transactionAmount(){
        return this.#transactionAmount;
    }
    set transactionAmount(newTransactionAmount: number){
        if (newTransactionAmount < 0){
            throw new Error("The transaction amount cannot be less than zero");
        }
        this.#transactionAmount = newTransactionAmount;
    }
    
    get transactionDate(){
        return this.#transactionDate;
    }
    set transactionDate(newTransactionDate: Date){
        if (newTransactionDate.getMilliseconds > Date.now){
            throw new Error("The transaction date cannot take place in the future");
        }
        this.#transactionDate = newTransactionDate;
    }
    
    get id(){
        return this.#id;
    }
}

export default Entry;