
/*
   SpendWise - Week 6 Interactive Budget Tracker
*/

// 1. STORE EXPENSES USING AN ARRAY
let expenses = [];
let monthlyBudget = 0;

// 2. CONNECT JAVASCRIPT TO HTML
const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");
const expenseForm = document.getElementById("expense-form");
const expenseName = document.getElementById("expense-name");
const expenseCategory = document.getElementById("expense-category");
const expenseAmount = document.getElementById("expense-amount");
const totalBudgetDisplay = document.getElementById("total-budget");
const totalExpensesDisplay = document.getElementById("total-expenses");
const remainingBalanceDisplay = document.getElementById("remaining-balance");
const expenseList = document.getElementById("expense-list");
const budgetMessage = document.getElementById("budget-message");

// 3. FORMAT MONEY
function formatMoney(amount) {
    return "KSh " + amount.toFixed(2);
}

// 4. CALCULATE TOTAL EXPENSES USING A LOOP
function calculateTotalExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// 5. CALCULATE REMAINING BALANCE
function calculateRemainingBalance() {
    const totalExpenses = calculateTotalExpenses();
    return monthlyBudget - totalExpenses;
}

// 6. DISPLAY EXPENSE RECORDS ON THE PAGE
function displayExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.textContent = "No expenses recorded yet.";
        return;
    }

    for (let i = 0; i < expenses.length; i++) {
        const expense = expenses[i];

        const expenseItem = document.createElement("div");
        expenseItem.className = "expense-item";

        const expenseDetails = document.createElement("span");
        expenseDetails.textContent =
            expense.name + " (" + expense.category + ") - " + formatMoney(expense.amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.dataset.index = i;

        expenseItem.appendChild(expenseDetails);
        expenseItem.appendChild(deleteButton);
        expenseList.appendChild(expenseItem);
    }
}

// 7. UPDATE THE DASHBOARD USING THE DOM
function updateDashboard() {
    const totalExpenses = calculateTotalExpenses();
    const remainingBalance = calculateRemainingBalance();

    totalBudgetDisplay.textContent = formatMoney(monthlyBudget);
    totalExpensesDisplay.textContent = formatMoney(totalExpenses);
    remainingBalanceDisplay.textContent = formatMoney(remainingBalance);

    displayExpenses();
    updateBudgetMessage(totalExpenses, remainingBalance);
}

// 8. USE CONDITIONALS FOR BUDGET FEEDBACK
function updateBudgetMessage(totalExpenses, remainingBalance) {
    if (monthlyBudget <= 0) {
        budgetMessage.textContent = "Please set your monthly budget to get started.";
    } else if (remainingBalance < 0) {
        budgetMessage.textContent = "Warning! You have exceeded your monthly budget.";
    } else if (remainingBalance === 0) {
        budgetMessage.textContent = "You have used your entire monthly budget.";
    } else if (remainingBalance <= monthlyBudget * 0.2) {
        budgetMessage.textContent =
            "Careful! You have used most of your budget. Only 20% or less remains.";
    } else {
        budgetMessage.textContent = "Great job! You are managing your budget well.";
    }
}

// 9. HANDLE THE MONTHLY BUDGET FORM
budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredBudget = Number(budgetInput.value);

    if (!Number.isFinite(enteredBudget) || enteredBudget <= 0) {
        alert("Please enter a valid budget greater than zero.");
        return;
    }

    monthlyBudget = enteredBudget;
    updateDashboard();
    budgetForm.reset();
});

// 10. HANDLE THE ADD EXPENSE FORM
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const category = expenseCategory.value;
    const amount = Number(expenseAmount.value);

    if (name === "" || category === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense information.");
        return;
    }

    const newExpense = {
        name: name,
        category: category,
        amount: amount
    };

    expenses.push(newExpense);

    updateDashboard();
    expenseForm.reset();
});

// 11. HANDLE DELETE BUTTON CLICKS
expenseList.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        const expenseIndex = Number(event.target.dataset.index);

        expenses.splice(expenseIndex, 1);

        updateDashboard();
    }
});

// 12. DISPLAY INITIAL DASHBOARD
updateDashboard();
