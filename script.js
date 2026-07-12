// =======================================
// TaskFlow - Smart Task Manager
// =======================================

// ---------- DOM ELEMENTS ----------

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");

const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("searchInput");
const filterTasks = document.getElementById("filterTasks");
const sortTasks = document.getElementById("sortTasks");
const themeToggle = document.getElementById("themeToggle");

// ---------- TASK ARRAY ----------

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// =======================================
// LOCAL STORAGE
// =======================================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// =======================================
// ADD TASK
// =======================================

taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = taskInput.value.trim();
    const date = taskDate.value;

    if (title === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {

        id: Date.now(),

        title,

        date,

        completed: false,

        createdAt: Date.now()

    };

    tasks.unshift(task);

    saveTasks();

    renderTasks();

    taskForm.reset();

});


// =======================================
// RENDER TASKS
// =======================================

function renderTasks() {

    let filteredTasks = [...tasks];

    // ---------- SEARCH ----------

    const keyword = searchInput.value.toLowerCase();

    if (keyword !== "") {

        filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(keyword)
        );

    }

    // ---------- FILTER ----------

    if (filterTasks.value === "completed") {

        filteredTasks = filteredTasks.filter(task => task.completed);

    }

    else if (filterTasks.value === "pending") {

        filteredTasks = filteredTasks.filter(task => !task.completed);

    }

    // ---------- SORT ----------

    if (sortTasks.value === "newest") {

        filteredTasks.sort(
            (a, b) => b.createdAt - a.createdAt
        );

    }

    else if (sortTasks.value === "oldest") {

        filteredTasks.sort(
            (a, b) => a.createdAt - b.createdAt
        );

    }

    else if (sortTasks.value === "az") {

        filteredTasks.sort(
            (a, b) => a.title.localeCompare(b.title)
        );

    }

    taskList.innerHTML = "";

    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

    }

    else {

        emptyState.style.display = "none";

    }

    filteredTasks.forEach(task => {

        const card = document.createElement("div");

        card.className = task.completed
            ? "task completed"
            : "task";

        card.innerHTML = `

            <div class="task-info">

                <h3>${task.title}</h3>

                <p>
                    ${task.date || "No Due Date"}
                </p>

            </div>

            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})"
                >
                    <i class="fa-solid fa-check"></i>
                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${task.id})"
                >
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        `;

        taskList.appendChild(card);

    });

    updateStatistics();

}


// =======================================
// UPDATE STATISTICS
// =======================================

function updateStatistics() {

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

}
// =======================================
// COMPLETE / UNDO TASK
// =======================================

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.completed = !task.completed;

    saveTasks();

    renderTasks();

}

// =======================================
// DELETE TASK
// =======================================

function deleteTask(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

}

// =======================================
// EDIT TASK
// =======================================

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const newTitle = prompt(
        "Edit your task:",
        task.title
    );

    if (
        newTitle === null ||
        newTitle.trim() === ""
    ) {
        return;
    }

    task.title = newTitle.trim();

    saveTasks();

    renderTasks();

}

// =======================================
// SEARCH
// =======================================

searchInput.addEventListener("input", renderTasks);

// =======================================
// FILTER
// =======================================

filterTasks.addEventListener("change", renderTasks);

// =======================================
// SORT
// =======================================

sortTasks.addEventListener("change", renderTasks);

// =======================================
// DARK MODE
// =======================================

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// =======================================
// INITIALIZE
// =======================================

renderTasks();

// =======================================
// END OF FILE
// =======================================