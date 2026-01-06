//--------------------Select Elements------------------//
// Select DOM elements
const todoInput = document.querySelector(".todo-input"); // connecting with js to ur html elements
const addButton = document.querySelector(".add-button");
const todosContainer = document.querySelector(".todos");
const emptyImage = document.querySelector(".empty-image");

// Load tasks from local storage when page loads:-when the user opens or refreshes the page,ur script should get the saved tasks(from localstorage) and display them
document.addEventListener("DOMContentLoaded", loadTasks); // Add task when button is clicked. loadtasks  is to display the saved tsks from localstorage when page opens or reloads

addButton.addEventListener("click", (e) => {
  // when u click the add button
  e.preventDefault(); // it stops the page from refreshing
  const task = todoInput.value.trim(); // reads the user typed inside the input.box(.todo-input) and removes the space for ex:-" buy "  it changes to "buy"

  if (task !== "") {
    // it checks whether the input box is empty  if  input box is empty it wont add blank task
    addTask(task); // add the task and show the new task on web page.
    saveTaskToLocal(task); //saves it to local storage
    todoInput.value = ""; // and clears the input because to add list again
    toggleEmptyImage(); // call toggleempty function and it hide image if one or more list are present
  }
});

// Add task to the list (DOM)
function addTask(taskText) {
  const li = document.createElement("li"); //creating dynamically a new li element in memory  now it is <li>
  li.classList.add("todo-item"); // giving class name as todo-item for list  <li class="todo-item"></li>  classList is a property

  li.innerHTML = `                                
    <span class="task">${taskText}</span>            
    <div class="actions">
      <button class="completed"><i class="fa fa-check"></i></button>
      <button class="delete"><i class="fa fa-trash"></i></button>
    </div>
  `;

  todosContainer.appendChild(li); // it will add list to the container at last element
}

// Handle click events on tasks (delete/complete)
todosContainer.addEventListener("click", (e) => {
  const item = e.target.closest("button"); //exact elementshould be clicked on <i> icon. closest means find the nearest button tag

  if (item?.classList.contains("delete")) {
    //check if the clicked button has class delete   that means the delete button was clicked
    const li = item.closest("li"); //finds the entire li that contains this delete button and removed that whole <li> from the list
    removeTaskFromLocal(li.querySelector(".task").textContent);
    li.remove();
  }

  if (item?.classList.contains("completed")) {
    const li = item.closest("li");
    li.classList.toggle("completed");
  }

  toggleEmptyImage();
});

// Save tasks to local storage
function saveTaskToLocal(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || []; //reads the saved data from local storage
  tasks.forEach((task) => addTask(task));
  toggleEmptyImage();
}

// Remove task from local storage
function removeTaskFromLocal(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Show/hide empty image
function toggleEmptyImage() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.length === 0) {
    emptyImage.style.display = "block";
  } else {
    emptyImage.style.display = "none";
  }
}

// ==================== FILTER TABS FUNCTIONALITY ====================

// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter");
const todoList = document.querySelector(".todos");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active")); // Add active class to clicked one
    button.classList.add("active");

    const filterType = button.textContent.toLowerCase();
    const allTasks = todoList.querySelectorAll(".todo-item");

    allTasks.forEach((task) => {
      switch (filterType) {
        case "all":
          task.style.display = "flex";
          break;
        case "completed":
          if (task.classList.contains("completed")) {
            task.style.display = "flex";
          } else {
            task.style.display = "none";
          }
          break;
        case "pending":
          if (!task.classList.contains("completed")) {
            task.style.display = "flex";
          } else {
            task.style.display = "none";
          }
          break;
      }
    });
  });
});
