let incomes = [];
let expenses = [];

export function addIncome(description, amount) {
    incomes.push({description, amount});
}

export function addExpense(description, amount) {
    expenses.push({description, amount});
}

export function getBalance() {
    let totalIncome = incomes.reduce((sum, inc) => sum + inc.amount, 0);
    let totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    return {
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense
    };
}
