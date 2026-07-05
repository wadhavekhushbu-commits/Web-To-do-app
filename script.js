let pendingList = document.getElementById("pendingList");
let completedList = document.getElementById("completedList");
let taskInput = document.getElementById("taskInput");

window.onload = function () {
    loadTasks();
};

function addTask() {

    let text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    let task = {
        text: text,
        completed: false,
        time: new Date().toLocaleString()
    };

    let tasks = getTasks();
    tasks.push(task);

    saveTasks(tasks);

    taskInput.value = "";

    loadTasks();
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    let tasks = getTasks();

    let pending = 0;
    let completed = 0;

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        let info = document.createElement("div");
        info.className = "task-text";
        info.innerHTML =
            "<strong>" + task.text + "</strong><br><small>Added: " + task.time + "</small>";

        let buttons = document.createElement("div");
        buttons.className = "buttons";

        let completeBtn = document.createElement("button");
        completeBtn.innerText = task.completed ? "Undo" : "Complete";
        completeBtn.className = "complete";

        completeBtn.onclick = function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks(tasks);
            loadTasks();
        };

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "edit";

        editBtn.onclick = function () {

            let newText = prompt("Edit Task", task.text);

            if (newText && newText.trim() !== "") {
                tasks[index].text = newText;
                saveTasks(tasks);
                loadTasks();
            }
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = function () {

            tasks.splice(index, 1);

            saveTasks(tasks);

            loadTasks();
        };

        buttons.appendChild(completeBtn);
        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        li.appendChild(info);
        li.appendChild(buttons);

        if (task.completed) {
            completedList.appendChild(li);
            completed++;
        } else {
            pendingList.appendChild(li);
            pending++;
        }

    });

    document.getElementById("pendingCount").innerText = pending;
    document.getElementById("completedCount").innerText = completed;

    document.getElementById("pendingMessage").style.display =
        pending === 0 ? "block" : "none";

    document.getElementById("completedMessage").style.display =
        completed === 0 ? "block" : "none";
}