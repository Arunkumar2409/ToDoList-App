const ul = document.getElementById("list-container");
    const input = document.getElementById("input");

    // Load tasks from local storage when page loads
    window.onload = function() {
        const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        savedTasks.forEach(task => addTaskToList(task.text, task.completed));
    };

    function add() {
        const taskText = input.value.trim();
        if (taskText === "") return alert("Please enter a task!");

        addTaskToList(taskText, false);
        saveTasks();
        input.value = "";
    }

    function addTaskToList(taskText, completed) {
        const listItem = document.createElement("li");
        if (completed) listItem.classList.add("completed");

        listItem.innerHTML = `
            <span>${taskText}</span>
            <div class="actions">
                <button class="complete-task" onclick="toggleComplete(event)">
                    ${completed ? "Uncomplete" : "Complete"}
                </button>
                <button class="edit-task" onclick="editItem(event)">Edit</button>
                <button class="delete-task" onclick="deleteItem(event)">Delete</button>
            </div>
        `;
        ul.appendChild(listItem);
    }

    function deleteItem(event) {
        event.target.closest("li").remove();
        saveTasks();
    }

    function toggleComplete(event) {
        const li = event.target.closest("li");
        li.classList.toggle("completed");
        event.target.textContent = li.classList.contains("completed") ? "Uncomplete" : "Complete";
    
        saveTasks();
    }

    function editItem(event) {
        
        const li = event.target.closest("li");
        const span = li.querySelector("span");
        const newTask = prompt("Edit your task:", span.textContent);
        
        if (newTask !== null && newTask.trim() !== "") {
            span.textContent = newTask.trim();
            saveTasks();
        }
    }

    function saveTasks() {
        const tasks = [];
        document.querySelectorAll("#list-container li").forEach(li => {
            tasks.push({
                text: li.querySelector("span").textContent,
                completed: li.classList.contains("completed")
            });
        });
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }