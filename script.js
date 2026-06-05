// --- DOM ELEMENTS ---
const memberForm = document.getElementById('member-form');
const memberNameInput = document.getElementById('member-name');
const expenseForm = document.getElementById('expense-form');
const expenseDescInput = document.getElementById('expense-desc');
const expenseAmountInput = document.getElementById('expense-amount');
const expensePayerSelect = document.getElementById('expense-payer');
const expenseList = document.getElementById('expense-list');
const settlementSummary = document.getElementById('settlement-summary');

// --- LOCAL STATE (FOR TESTING BEFORE BACKEND IS READY) ---
let localMembers = [];
let localExpenses = [];

// --- 1. ADD MEMBER HANDLING ---
memberForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents page from reloading
    const name = memberNameInput.value.trim();
    
    if (name) {
        // TODO: Swap this block with a POST request to Backend later
        // fetch('/api/users', { method: 'POST', body: JSON.stringify({ name }) })
        
        localMembers.push(name);
        updateDropdowns();
        calculateMockBalances(); // Recalculate balances dynamically
        
        memberNameInput.value = ''; // Clear input
    }
});

// Update the dropdown menu selection list dynamically
function updateDropdowns() {
    // Reset dropdown while keeping the default option
    expensePayerSelect.innerHTML = '<option value="">-- Select Member --</option>';
    
    localMembers.forEach((member, index) => {
        const option = document.createElement('option');
        option.value = index; // Storing index for local testing (will use database ID later)
        option.textContent = member;
        expensePayerSelect.appendChild(option);
    });
}

// --- 2. LOG EXPENSE HANDLING ---
expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = expenseDescInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);
    const payerIndex = expensePayerSelect.value;

    if (desc && amount && payerIndex !== "") {
        const payerName = localMembers[payerIndex];
        
        // TODO: Swap this block with a POST request to Backend later
        /*
        fetch('/api/expenses', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ description: desc, amount: amount, paid_by: payerName }) 
        })
        */

        localExpenses.push({ desc, amount, paidBy: payerName });
        renderExpenses();
        calculateMockBalances();
        
        // Reset inputs
        expenseDescInput.value = '';
        expenseAmountInput.value = '';
        expensePayerSelect.value = '';
    }
});

// Render list of expenses to screen
function renderExpenses() {
    expenseList.innerHTML = ''; // Clear older view
    
    if (localExpenses.length === 0) {
        expenseList.innerHTML = '<li class="empty-state">No expenses logged yet.</li>';
        return;
    }

    localExpenses.forEach(exp => {
        const li = document.createElement('li');
        li.innerHTML = `<span><strong>${exp.desc}</strong> (Paid by ${exp.paidBy})</span> <span>₦${exp.amount.toFixed(2)}</span>`;
        expenseList.appendChild(li);
    });
}

// --- 3. TEMPORARY LOCAL MATH (UNTIL BACKEND TEAM IS DONE) ---
// This acts as a placeholder for the GET /api/summary request
function calculateMockBalances() {
    if (localMembers.length === 0) return;

    settlementSummary.innerHTML = '';
    
    // Step A: Calculate grand total
    let totalPool = 0;
    localExpenses.forEach(exp => totalPool += exp.amount);
    
    // Step B: Find average target cost per person
    let targetShare = totalPool / localMembers.length;

    // Step C: Track how much each person paid in total
    let paidMap = {};
    localMembers.forEach(m => paidMap[m] = 0);
    localExpenses.forEach(exp => paidMap[exp.paidBy] += exp.amount);

    // Step D: Calculate final individual metrics
    localMembers.forEach(member => {
        let actualPaid = paidMap[member];
        let balance = actualPaid - targetShare;

        const div = document.createElement('div');
        div.style.padding = '8px 0';
        div.style.borderBottom = '1px dashed #ccc';

        if (balance > 0) {
            div.innerHTML = ` ${member}: Spent ₦${actualPaid.toFixed(2)} | <span class="positive">Owed ₦${balance.toFixed(2)}</span>`;
        } else if (balance < 0) {
            div.innerHTML = ` ${member}: Spent ₦${actualPaid.toFixed(2)} | <span class="negative">Owes ₦${Math.abs(balance).toFixed(2)}</span>`;
        } else {
            div.innerHTML = ` ${member}: Spent ₦${actualPaid.toFixed(2)} | Settled Up`;
        }
        settlementSummary.appendChild(div);
    });
}