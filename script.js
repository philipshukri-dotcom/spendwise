
/*
  SpendWise - Week 6 JavaScript Foundation
*/

// 1. Collect user input
const userName = prompt("Welcome to SpendWise! What is your name?");

const budgetInput = prompt("Enter your monthly budget (KES):");
const foodInput = prompt("Enter your food expenses (KES):");
const transportInput = prompt("Enter your transport expenses (KES):");
const otherInput = prompt("Enter your other expenses (KES):");

// 2. Convert input into numbers
const monthlyBudget = Number(budgetInput);
const foodExpenses = Number(foodInput);
const transportExpenses = Number(transportInput);
const otherExpenses = Number(otherInput);

// 3. Store expense data
const expenses = {
    food: foodExpenses,
    transport: transportExpenses,
    other: otherExpenses
};

// 4. Function to calculate total expenses
function calculateTotalExpenses(expenseData) {
    return expenseData.food
        + expenseData.transport
        + expenseData.other;
}

// 5. Function to calculate remaining balance
function calculateRemainingBalance(budget, totalExpenses) {
    return budget - totalExpenses;
}

// 6. Calculate the results
const totalExpenses = calculateTotalExpenses(expenses);

const remainingBalance = calculateRemainingBalance(
    monthlyBudget,
    totalExpenses
);

// 7. Validate the inputs
const inputs = [
    monthlyBudget,
    foodExpenses,
    transportExpenses,
    otherExpenses
];

const validInputs = inputs.every(
    amount => Number.isFinite(amount) && amount >= 0
);

// 8. Display the budget report
console.log("===== SpendWise Budget Report =====");

if (
    userName === null ||
    userName.trim() === "" ||
    budgetInput === null ||
    foodInput === null ||
    transportInput === null ||
    otherInput === null
) {
    console.log("Report cancelled. Please enter all required information.");
} else if (!validInputs) {
    console.log("Invalid input. Please enter non-negative numbers.");
} else {
    console.log(`Welcome, ${userName.trim()}!`);
    console.log(`Monthly Budget: KES ${monthlyBudget.toFixed(2)}`);
    console.log(`Food Expenses: KES ${foodExpenses.toFixed(2)}`);
    console.log(`Transport Expenses: KES ${transportExpenses.toFixed(2)}`);
    console.log(`Other Expenses: KES ${otherExpenses.toFixed(2)}`);
    console.log(`Total Expenses: KES ${totalExpenses.toFixed(2)}`);
    console.log(`Remaining Balance: KES ${remainingBalance.toFixed(2)}`);

    if (remainingBalance < 0) {
        console.log("Warning: You have exceeded your budget!");
    } else {
        console.log("Great! You are within your budget.");
    }
}

console.log("===== End of Report =====");
