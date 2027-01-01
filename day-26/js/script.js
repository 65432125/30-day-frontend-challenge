// Select HTML elements
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const errorMessage = document.querySelector("#errorMessage");

console.log(taskForm);
console.log(taskInput);
console.log(taskList);
console.log(taskCount);
console.log(errorMessage);

// Store all tasks in an array
let tasks = [];

// Count tasks that are not completed
function getRemainingTasks(taskArray) {
    let remaining = 0;

    for (const task of taskArray) {
        if (!task.completed) {
            remaining++;
        }
    }

    return remaining;
}

console.log(getRemainingTasks([
    { name: "Read a book", completed: false },
    { name: "Study JavaScript", completed: false },
    { name: "Exercise", completed: true }
]));

// Update the number of remaining tasks on the page
function updateTaskCount() {
    const remaining = getRemainingTasks(tasks);

    taskCount.textContent = `${remaining} tasks remaining`;
}

// Display tasks on the webpage
function displayTasks() {
    taskList.innerHTML = "";

    for (const task of tasks) {
        const listItem = document.createElement("li");

// Add a class when a task is completed
listItem.classList.toggle("completed", task.completed);

// Display the task name
    const taskName = document.createElement("span");
    taskName.textContent = task.name;

// Create a complete button
    const completeButton = document.createElement("button");
    completeButton.textContent = task.completed ? "Completed" : "Complete";

// Create a delete button
const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

// Delete the task
deleteButton.addEventListener("click", function() {
    tasks = tasks.filter(function(item) {
        return item !== task;
    });

    displayTasks();
    updateTaskCount();
});

// Mark task as completed
    completeButton.addEventListener("click", function() {
    task.completed = !task.completed;

    displayTasks();
    updateTaskCount();
});

    listItem.appendChild(taskName);
    listItem.appendChild(completeButton);
    listItem.appendChild(deleteButton);

    taskList.appendChild(listItem);
    }
}

// Listen for form submission
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

// Check if the input is empty
    if (taskName === "") {
        errorMessage.textContent = "Please enter a task!";
        return;
    }

// Add the task to the array
    tasks.push({
    name: taskName,
    completed: false
    });

    displayTasks();
    updateTaskCount();

    taskInput.value = "";
    errorMessage.textContent = "";

    console.log(tasks);
});
