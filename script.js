let habits = JSON.parse(localStorage.getItem("habits")) || [];

// SAVE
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
function toggle(i) {

    let today = new Date().toDateString();
    let h = habits[i];

    if (!h.done) {

        h.done = true;

        if (h.lastDone !== today) {
            h.streak++;
            h.lastDone = today;
        }

        // 🎉 CONFETTI EFFECT
        confetti();

    } else {
        h.done = false;
    }

    save();
    render();
}

// DELETE
function del(i) {
    habits.splice(i, 1);
    save();
    render();
}

// STATS
function updateStats() {

    let total = habits.length;
    let done = habits.filter(h => h.done).length;

    let percent = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("percent").innerText = percent + "%";

    let maxStreak = Math.max(0, ...habits.map(h => h.streak));

    document.getElementById("streakCount").innerText = maxStreak;
}

// RENDER
function render() {

    let container = document.getElementById("habitList");

    container.innerHTML = "";

    habits.forEach((h, i) => {

        container.innerHTML += `
        <div class="habit ${h.done ? "done" : "notdone"}">

            <h3>
                ${h.name}
                ${h.streak >= 3 ? `<span class="badge">🔥 ${h.streak}</span>` : ""}
            </h3>

            <button onclick="toggle(${i})">
                ${h.done ? "Undo" : "Done"}
            </button>

            <button onclick="del(${i})">Delete</button>

        </div>
        `;
    });

    updateStats();
}

// INIT
render();