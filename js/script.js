// Get elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const startTime = document.getElementById('startTime');
const endTime = document.getElementById('endTime');

// Add Task
addBtn.addEventListener('click', () => {

    let taskText = taskInput.value.trim();
    let start = startTime.value;
    let end = endTime.value;

    // Validation
    if (taskText === "" || start === "" || end === "") {
        alert("All fields are required!");
        return;
    }

    // Create list item
    const li = document.createElement("li");
    li.classList.add("task-item");

    // Task text
    const span = document.createElement("span");
    span.textContent = `${taskText} (${start} - ${end})`;

    // Button container
    const btnContainer = document.createElement("div");
    btnContainer.classList.add("btn-container");

    //Done button
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.classList.add("done-btn");

    doneBtn.addEventListener("click", () => {
        span.classList.toggle("completed");

        // Toggle button text
        doneBtn.textContent = span.classList.contains("completed") ? "Undo" : "Done";
    });

    //Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    // Append buttons
    btnContainer.appendChild(doneBtn);
    btnContainer.appendChild(deleteBtn);

    // Append elements to li
    li.appendChild(span);
    li.appendChild(btnContainer);

    // Add to list
    taskList.appendChild(li);

    // Clear inputs
    taskInput.value = "";
    startTime.value = "";
    endTime.value = "";
});