class bankAccount {
    constructor (accountNumber, accountHolder, balance = 0) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
}

deposit (amount) {
        this.balance += amount;
        console.log(`Deposited: $${amount}. New balance: $${this.balance}`);
    }   

withdraw (amount) {
    this.balance -= amount;
    console.log(`Withdrew: $${amount}. New balance: $${this.balance}`);
})

getBalance () {
    return this.balance;    
}