import { addIncome, addExpense, getBalance } from '../js-7/task4.js';

const incomeDesc = document.getElementById("incomeDesc");
const incomeAmount = document.getElementById("incomeAmount");
const expenseDesc = document.getElementById("expenseDesc");
const expenseAmount = document.getElementById("expenseAmount");

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");

document.getElementById("addIncomeBtn").addEventListener("click", () => {
    let desc = incomeDesc.value;
    let amt = Number(incomeAmount.value);
    if (desc !== "" && amt > 0) {
        addIncome(desc, amt);
        incomeDesc.value = "";
        incomeAmount.value = "";
        updateSummary();
    }
});

document.getElementById("addExpenseBtn").addEventListener("click", () => {
    let desc = expenseDesc.value;
    let amt = Number(expenseAmount.value);
    if (desc !== "" && amt > 0) {
        addExpense(desc, amt);
        expenseDesc.value = "";
        expenseAmount.value = "";
        updateSummary();
    }
});

function updateSummary() {
    let summary = getBalance();
    totalIncomeEl.textContent = summary.totalIncome;
    totalExpenseEl.textContent = summary.totalExpense;
    balanceEl.textContent = summary.balance;
}

updateSummary();
