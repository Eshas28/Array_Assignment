
let tasks = [];

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task !== "") {
        tasks.push(task);
        input.value = "";
        displayTasks();
    }
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        li.textContent = tasks[i];

        let button = document.createElement("button");
        button.textContent = "Delete";

        button.onclick = function() {
            deleteTask(i);
        };

        li.appendChild(button);
        list.appendChild(li);
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

function clearAll() {
    tasks = [];
    displayTasks();
}
