
# SpendWise - Interactive Budget Tracker

## Project Overview

SpendWise is a personal budget tracking application that helps users manage their monthly budgets, record expenses, monitor spending, and calculate their remaining balance.

This project was improved using JavaScript to make the application interactive and user-friendly.

## Features and Improvements

- Users can set their monthly budget.
- Users can add expenses with names, categories, and amounts.
- The application automatically calculates total expenses.
- The dashboard displays the monthly budget, total expenses, and remaining balance.
- Users can view their expense history.
- Users can delete expenses.
- The application displays budget warnings when spending exceeds the available budget.

## JavaScript Concepts Used

### 1. Conditionals

I used `if`, `else if`, and `else` statements to check the user's spending and display appropriate budget messages.

For example:
- When the remaining balance is negative, the application warns that the budget has been exceeded.
- When the balance is zero, it informs the user that the entire budget has been used.
- When the remaining balance is low, it displays a warning.

### 2. Arrays

I used an array called `expenses` to store multiple expense records.

Each expense contains:
- Expense name
- Expense category
- Expense amount

The `push()` method adds new expenses, while the `splice()` method removes deleted expenses.

### 3. Loops

I used `for` loops to process the expenses array.

The loops calculate total expenses and display all recorded expenses on the page.

### 4. DOM Manipulation

I used JavaScript DOM methods to update the webpage without reloading it.

Examples include:
- `document.getElementById()`
- `document.createElement()`
- `textContent`
- `appendChild()`

These methods allow the dashboard and expense history to update automatically.

### 5. Event Listeners

I used `addEventListener()` to respond to user actions.

The application listens for:
- Budget form submissions.
- Expense form submissions.
- Delete button clicks.

This makes SpendWise interactive.

## Challenges and Solutions

One challenge was connecting JavaScript to the HTML elements.

I solved this by using `document.getElementById()` to select the correct elements.

Another challenge was calculating the remaining balance whenever an expense was added or deleted.

I solved this by creating calculation functions and calling `updateDashboard()` whenever the expense records changed.

I also tested the budget warning messages to ensure that the application responds correctly when users exceed their budgets.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a web browser.
4. Set a monthly budget and start adding expenses.

## Conclusion

This project helped me understand how JavaScript arrays, loops, conditionals, DOM manipulation, and event listeners can be used to build an interactive web application.

SpendWise now allows users to manage their budgets and track expenses more effectively.
