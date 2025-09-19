const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const filterInput = document.getElementById("filter-input");
const todoList = document.getElementById("todo-list");
const clearAllBtn = document.getElementById("clear-all");

let todos = [];

// Render To-Do list
function renderTodos(filter = "") {
  todoList.innerHTML = "";
  todos
    .filter(todo => todo.text.toLowerCase().includes(filter.toLowerCase()))
    .forEach((todo, index) => {
      const li = document.createElement("li");
      li.className = "todo-item";

      const span = document.createElement("span");
      span.textContent = `${todo.text} (Due: ${todo.date})`;

      const buttons = document.createElement("div");
      buttons.className = "todo-buttons";

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "edit-btn";
      editBtn.onclick = () => editTodo(index);

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => deleteTodo(index);

      buttons.appendChild(editBtn);
      buttons.appendChild(deleteBtn);

      li.appendChild(span);
      li.appendChild(buttons);
      todoList.appendChild(li);
    });
}

// Add To-Do
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const newTodo = {
    text: todoInput.value,
    date: dateInput.value
  };
  todos.push(newTodo);
  renderTodos();
  form.reset();
});

// Filter To-Do
filterInput.addEventListener("input", (e) => {
  renderTodos(e.target.value);
});

// Edit To-Do
function editTodo(index) {
  const newText = prompt("Edit your task:", todos[index].text);
  const newDate = prompt("Edit due date (YYYY-MM-DD):", todos[index].date);
  if (newText && newDate) {
    todos[index].text = newText;
    todos[index].date = newDate;
    renderTodos();
  }
}

// Delete single To-Do
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Delete All
clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure to delete all tasks?")) {
    todos = [];
    renderTodos();
  }
});

// Initial render
renderTodos();