let budget = 0;
let totalExpense = 0;

function setBudget() {
    budget = parseInt(document.getElementById("budgetInput").value);
    alert("Budget set to ₹" + budget);
}

function addExpense() {
    let expense = parseInt(document.getElementById("expenseInput").value);

    if (isNaN(expense) || expense <= 0) {
        alert("Enter valid amount");
        return;
    }

    totalExpense += expense;

    document.getElementById("total").innerText = totalExpense;

    checkBudget();
}

function checkBudget() {
    let warning = document.getElementById("warningMessage");

    if (totalExpense > budget) {
        warning.innerText = "🚨 Budget Exceeded!";
        warning.style.color = "red";
    } 
    else if (totalExpense > budget * 0.8) {
        warning.innerText = "⚠️ Near Budget Limit!";
        warning.style.color = "orange";
    } 
    else {
        warning.innerText = "✅ Within Budget";
        warning.style.color = "green";
    }
}