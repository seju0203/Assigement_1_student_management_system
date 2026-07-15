// 4. Create a BankAccount class with Properties accountHolder and balance with deposit() and withdraw() methods to print updated balance after each operation.
class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        console.log("Balance after Deposit =", this.balance);
    }

    withdraw(amount) {
        this.balance -= amount;
        console.log("Balance after Withdraw =", this.balance);
    }
}

const account = new BankAccount("Sejal", 10000);

account.deposit(5000);
account.withdraw(3000);