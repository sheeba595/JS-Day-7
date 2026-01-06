function BankAccount(accountNumber, balance) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.deposit = function(amount) {
        if (amount > 0) {
            this.balance += amount;
        }
    };
    this.withdraw = function(amount) {
        if (amount > this.balance) {
            alert("Insufficient balance");
        } else if (amount > 0) {
            this.balance -= amount;
        }
    };
    this.getBalance = function() {
        return this.balance;
    };
}

let account;

function createAccount() {
    let accNum = document.getElementById("accountNumber").value;
    let initial = Number(document.getElementById("initialBalance").value);
    if (accNum !== "" && initial >= 0) {
        account = new BankAccount(accNum, initial);
        updateBalance();
        alert("Account created successfully!");
    }
}

function deposit() {
    let amt = Number(document.getElementById("amount").value);
    if (account) {
        account.deposit(amt);
        updateBalance();
    } else {
        alert("Create an account first");
    }
}

function withdraw() {
    let amt = Number(document.getElementById("amount").value);
    if (account) {
        account.withdraw(amt);
        updateBalance();
    } else {
        alert("Create an account first");
    }
}

function updateBalance() {
    if (account) {
        document.getElementById("balanceDisplay").textContent = "Balance: $" + account.getBalance();
    }
}
