
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");
const remainingTasks = document.getElementById("remainingTasks");

// Array to store task objects
let tasks = [];

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    // Reject empty tasks
    if (text === "") {
        message.textContent = "Please enter a task!";
        return;
    }

    message.textContent = "";

    // Create a task object
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
});

// Display tasks from the array
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task) {
        const li = document.createElement("li");

        // Store the task ID on the list element
        li.dataset.id = task.id;

        li.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.type = "button";

        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });

    // Count tasks that are not completed
    const count = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    remainingTasks.textContent =
        count + (count === 1 ? " task left" : " tasks left");
}

// Handle clicking tasks and Delete buttons
taskList.addEventListener("click", function(event) {
    const li = event.target.closest("li");

    if (!li) {
        return;
    }

    // Convert the dataset ID string to a number
    const id = Number(li.dataset.id);

    // Delete the selected task
    if (event.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
    } else {
        // Toggle completed status
        const task = tasks.find(function(task) {
            return task.id === id;
        });

        if (task) {
            task.completed = !task.completed;
        }
    }

    renderTasks();
});

// Initial display
renderTasks();
