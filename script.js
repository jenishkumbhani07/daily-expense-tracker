const expenseForm = document.getElementById('expenseForm');
const expenseName = document.getElementById('expenseName');
const expenseAmount = document.getElementById('expenseAmount');
const expenseList = document.getElementById('expenseList');
const totalAmount = document.getElementById('totalAmount');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function saveAndRender() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
    renderExpenses();
}

function renderExpenses() {
    expenseList.innerHTML = '';
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        const item = expenses[i];
        total += item.amount;

        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} - ₹${item.amount}</span>
            <button class="delete-btn" onclick="deleteExpense(${item.id})">Delete</button>
        `;
        expenseList.appendChild(li);
    }

    totalAmount.textContent = total;
}

function deleteExpense(id) {
    expenses = expenses.filter(function(item) {
        return item.id !== id;
    });
    saveAndRender();
}

expenseForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if (name === '' || amount <= 0) {
        alert('Sahi naam aur amount daalo!');
        return;
    }

    const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount
    };

    expenses.push(newExpense);
    expenseName.value = '';
    expenseAmount.value = '';

    saveAndRender();
});

renderExpenses();