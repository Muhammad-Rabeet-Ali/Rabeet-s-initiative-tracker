let tasksData = localStorage.getItem("tasks") 
    ? JSON.parse(localStorage.getItem("tasks")) 
    : { todo: [], progress: [], done: [] };

const todoColumn = document.querySelector("#todo");
const progressColumn = document.querySelector("#progress");
const doneColumn = document.querySelector("#done");
const modal = document.querySelector(".modal");
const toggleBtn = document.querySelector("#toggle-modal");
const bgOverlay = document.querySelector(".bg");
const form = document.querySelector("#task-form");
const columns = [todoColumn, progressColumn, doneColumn];
let draggedElement = null;

function updateStorageAndCounters() {
    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const countSpan = col.querySelector(".counter");
        
        if (countSpan) {
            countSpan.textContent = tasks.length;
        }

        tasksData[col.id] = Array.from(tasks).map(task => ({
            title: task.querySelector("h2").innerText,
            desc: task.querySelector("p").innerText,
        }));
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
}

function addTask(title, desc, column) {
    const div = document.createElement("div");
    const h2 = document.createElement("h2");
    const p = document.createElement("p");
    const btn = document.createElement("button");

    div.classList.add("task");
    div.setAttribute("draggable", "true");
    btn.classList.add("hover");

    h2.textContent = title;
    p.textContent = desc;
    btn.textContent = "Delete";

    div.appendChild(h2);
    div.appendChild(p);
    div.appendChild(btn);

    btn.addEventListener("click", function () {
        div.remove();
        updateStorageAndCounters();
    });

    div.addEventListener("dragstart", function () {
        draggedElement = div;
        div.style.opacity = "0.5";
    });

    div.addEventListener("dragend", function () {
        draggedElement = null;
        div.style.opacity = "1";
    });

    column.appendChild(div);
}

function loadInitialTasks() {
    for (const colId in tasksData) {
        const targetColumn = document.querySelector(`#${colId}`);
        if (targetColumn) {
            tasksData[colId].forEach(task => {
                addTask(task.title, task.desc, targetColumn);
            });
        }
    }
    
    columns.forEach(col => {
        const countSpan = col.querySelector(".counter");
        if (countSpan) {
            countSpan.textContent = col.querySelectorAll(".task").length;
        }
    });
}

function applyDragFeatures(column) {
    column.addEventListener("dragenter", function (e) {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", function (e) {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", function (e) {
        e.preventDefault();
    });

    column.addEventListener("drop", function (e) {
        e.preventDefault();
        if (draggedElement) {
            column.appendChild(draggedElement);
        }
        column.classList.remove("hover-over");
        updateStorageAndCounters();
    });
}

columns.forEach(applyDragFeatures);

toggleBtn.addEventListener("click", function (e) {
    e.preventDefault();
    modal.classList.add("active");
});

bgOverlay.addEventListener("click", function (e) {
    e.preventDefault();
    modal.classList.remove("active");
});

form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    const taskTitle = document.getElementById("inp").value.trim();
    const taskDesc = document.getElementById("textarea").value.trim();

    if (taskTitle === "") {
        alert("Please enter the name of task");
        return;
    }

    addTask(taskTitle, taskDesc, todoColumn);
    updateStorageAndCounters();
    
    modal.classList.remove("active");
    form.reset();
});

loadInitialTasks();
