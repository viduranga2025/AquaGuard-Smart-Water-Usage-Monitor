let waterData = {
    total: 0,
    goal: 50
};

// 1. Navigation Actions
function switchTab(viewId, element) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');

    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById(`${viewId}-view`).classList.remove('hidden');

    showToast(`Switched to ${viewId}`);
}

// 2. Logging Logic
function logWater(amount) {
    waterData.total += amount;
    updateUI();
    showToast(`Added ${amount}L of usage`);
    
    // Auto-return to home to see progress
    setTimeout(() => {
        document.querySelector('.nav-item').click();
    }, 1000);
}

// 3. Goal Setting Logic
function setGoal() {
    const val = parseInt(document.getElementById('goalInput').value);
    if (!val) return showToast("Enter a valid number!");

    waterData.goal = val;
    updateUI();
    showToast(`New Goal: ${val}L per day`);
    document.getElementById('goalInput').value = '';
}

// 4. UI Update Logic
function updateUI() {
    document.getElementById('totalLitres').innerText = `${waterData.total} L`;
    
    const percentage = Math.min((waterData.total / waterData.goal) * 100, 100);
    document.getElementById('usageFill').style.width = `${percentage}%`;

    const status = document.getElementById('statusMsg');
    if (waterData.total >= waterData.goal) {
        status.innerText = "Goal Reached! Be careful.";
        status.style.color = "#ef4444";
        document.getElementById('usageFill').style.background = "#ef4444";
    } else {
        status.innerText = `Keep it under ${waterData.goal}L`;
        status.style.color = "#64748b";
        document.getElementById('usageFill').style.background = "#0ea5e9";
    }
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.remove('hidden');
    setTimeout(() => t.classList.add('hidden'), 2500);
}