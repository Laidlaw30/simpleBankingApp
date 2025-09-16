import bankAccount from './bankAccount.js';

const myAccount = new bankAccount('123456789', 'AndyLaidlaw', 1000); // Initial balance of 1000

myAccount.deposit(500); // Deposit 500
myAccount.withdraw(200); // Withdraw 200
console.log(`Current Balance: $${myAccount.getBalance()}`); // Check balance



