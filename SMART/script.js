let tasks = [];

function showSection(id) {
    document.querySelectorAll("main section").forEach(sec => sec.classList.remove("active"));
    document.querySelector(`#${id}`).classList.add("active");
    document.querySelectorAll(".sidebar li").forEach(li => li.classList.remove("active"));
    event.target.closest("li").classList.add("active");
    if (id === "dashboard") updateDashboard();
    if (id === "tasks") renderTasks();
}

document.getElementById("taskForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const newTask = {
        title: document.getElementById("taskTitle").value,
        topic: document.getElementById("taskTopic").value,
        deadline: document.getElementById("taskDeadline").value,
        priority: document.getElementById("taskPriority").value,
        category: document.getElementById("taskCategory").value,
        completed: false
    };
    tasks.push(newTask);
    this.reset();
    renderTasks();
    updateDashboard();
});

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const div = document.createElement("div");
        div.className = "task" + (task.completed ? " completed" : "");
        div.innerHTML = `
            <span>${task.title} - ${task.priority} - ${task.deadline}</span>
            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>`;
        taskList.appendChild(div);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
    updateDashboard();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
    updateDashboard();
}

function updateDashboard() {
    const summary = document.getElementById("taskSummary");
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const ongoing = tasks.filter(t => !t.completed).length;

    summary.innerHTML = `
        <h3>Total Tasks: ${total}</h3>
        <p>Completed: ${completed}</p>
        <p>Ongoing: ${ongoing}</p>`;
}
