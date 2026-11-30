
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

let tasks = [];

function updateSummary() {
    document.getElementById("total").textContent =
        `Total: ${tasks.length}`;

    document.getElementById("pending").textContent =
        `Pending: ${tasks.filter(task => !task.completed).length}`;

    document.getElementById("completed").textContent =
        `Completed: ${tasks.filter(task => task.completed).length}`;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const item = document.createElement("li");

        const title = document.createElement("span");
        title.textContent = task.title;

        if (task.completed) {
            title.classList.add("completed");
        }

        title.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete");

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        item.append(title, deleteButton);
        taskList.appendChild(item);
    });

    updateSummary();
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const title = input.value.trim();

    if (!title) return;

    tasks.push({ title, completed: false });
    input.value = "";

    renderTasks();
});
