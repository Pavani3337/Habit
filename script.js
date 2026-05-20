let habits = JSON.parse(localStorage.getItem("habits")) || [];

// SAVE DATA
function save() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

// ADD HABIT
function addHabit() {

    let input = document.getElementById("habitInput");

    let text = input.value.trim();

    if (!text) return;

    habits.push({
        name: text,
        done: false,
        streak: 0,
        lastDone: null
    });

    input.value = "";

    save();
    render();
}

// TOGGLE HABIT
function toggle(index) {

    let today = new Date().toDateString();

    let habit = habits[index];

    if (!habit.done) {

        habit.done = true;

        if (habit.lastDone === today) {
            // already done today
        } else {
            habit.streak++;
            habit.lastDone = today;
        }

    } else {
        habit.done = false;
    }

    save();
    render();
}

// DELETE HABIT
function removeHabit(index) {
    habits.splice(index, 1);
    save();
    render();
}

// RESET DAILY (auto reset every refresh/day)
function dailyReset() {

    let today = new Date().toDateString();

    habits.forEach(h => {

        if (h.lastDone !== today) {
            h.done = false;
        }
    });
}

// CALCULATE PERCENTAGE
function updateStats() {

    let total = habits.length;
    let done = habits.filter(h => h.done).length;

    let percent = total === 0 ? 0 : Math.round((done / total) * 100);

    document.getElementById("percent").innerText = percent;
}

// RENDER
function render() {

    let list = document.getElementById("habitList");

    list.innerHTML = "";

    habits.forEach((h, i) => {

        list.innerHTML += `
        <li>
            ${h.done ? "✅" : "⬜"} ${h.name}
            <br>
            🔥 Streak: ${h.streak}

            <br><br>

            <button onclick="toggle(${i})">
                ${h.done ? "Undo" : "Done"}
            </button>

            <button onclick="removeHabit(${i})">Delete</button>
        </li>
        `;
    });

    updateStats();
}

// INIT
dailyReset();
render();