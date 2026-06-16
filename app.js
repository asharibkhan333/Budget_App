var budget = 0;
var expenses = [];
var editId = null;

var budgetInput = document.getElementById('budget-input');
var setBudgetBtn = document.getElementById('set-budget');
var productTitle = document.getElementById('product-title');
var productCost = document.getElementById('product-cost');
var checkAmountBtn = document.getElementById('check-amount');

var totalBudgetEl = document.getElementById('total-budget');
var totalExpensesEl = document.getElementById('total-expenses');
var balanceEl = document.getElementById('balance');
var expenseListEl = document.getElementById('expense-list-container');

setBudgetBtn.addEventListener('click', function () {
    var value = parseFloat(budgetInput.value);
    if (value > 0) {
        budget = value;
        budgetInput.value = '';
        updateSummary();
    } else {
        alert('Please enter a valid budget amount');
    }
});

checkAmountBtn.addEventListener('click', function () {
    var title = productTitle.value.replace(/^\s+|\s+$/g, '');
    var cost = parseFloat(productCost.value);

    if (title === '' || cost <= 0 || isNaN(cost)) {
        alert('Please enter valid title and cost');
        return;
    }

    if (editId !== null) {
        var updatedExpenses = [];
        for (var i = 0; i < expenses.length; i += 1) {
            if (expenses[i].id === editId) {
                updatedExpenses.push({
                    id: expenses[i].id,
                    title: title,
                    cost: cost
                });
            } else {
                updatedExpenses.push(expenses[i]);
            }
        }
        expenses = updatedExpenses;
        editId = null;
        checkAmountBtn.textContent = 'Check Amount';
    } else {
        expenses.push({
            id: Date.now(),
            title: title,
            cost: cost
        });
    }

    productTitle.value = '';
    productCost.value = '';
    renderExpenses();
    updateSummary();
});

function renderExpenses() {
    expenseListEl.innerHTML = '';
    for (var i = 0; i < expenses.length; i += 1) {
        var item = expenses[i];
        var div = document.createElement('div');
        div.className = 'expense-item';

        var inner = '' +
            '<div class="expense-info">' +
            '<span>' + item.title + '</span>' +
            '<span>' + item.cost + '</span>' +
            '</div>' +
            '<div class="expense-actions">' +
            '<button onclick="editExpense(' + item.id + ')">✏️</button>' +
            '<button onclick="deleteExpense(' + item.id + ')">🗑️</button>' +
            '</div>';

        div.innerHTML = inner;
        expenseListEl.appendChild(div);
    }
}

function updateSummary() {
    var totalExp = 0;
    for (var i = 0; i < expenses.length; i += 1) {
        totalExp += expenses[i].cost;
    }

    totalBudgetEl.textContent = budget;
    totalExpensesEl.textContent = totalExp;
    balanceEl.textContent = budget - totalExp;
}

function editExpense(id) {
    var item = null;
    for (var i = 0; i < expenses.length; i += 1) {
        if (expenses[i].id === id) {
            item = expenses[i];
            break;
        }
    }
    if (item === null) {
        return;
    }
    productTitle.value = item.title;
    productCost.value = item.cost;
    editId = id;
    checkAmountBtn.textContent = 'Update';
}

function deleteExpense(id) {
    var newExpenses = [];
    for (var i = 0; i < expenses.length; i += 1) {
        if (expenses[i].id !== id) {
            newExpenses.push(expenses[i]);
        }
    }
    expenses = newExpenses;
    renderExpenses();
    updateSummary();
}

updateSummary();