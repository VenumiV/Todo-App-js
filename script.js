const todoCreateButton = document.querySelector("#todo_create_button");
const todoContainer = document.querySelector(".todo_container");
const todoInput = document.querySelector("#todo_input");

const todoItems = [];

todoCreateButton.addEventListener("click", () => {
  const todoText = todoInput.value.trim();

  if (todoText === "") {
    alert("Please enter a valid input");
    return;
  }


  todoItems.push(todoText);

 //Make the input field empty after adding one
  todoInput.value = "";

 //todoItems array map to 
  const todoElements = todoItems.map((todoItem) => {
    return `
      <div class="todo_item">
        <div class="todo_item_left">
          <input type="checkbox" />
          <span>${todoItem}</span>
        </div>
        <div class="todo_item_right">
          <svg
            class="todo_delete_button lucide lucide-trash"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="red"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round">
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
        </div>
      </div>
    `;
  });


  todoContainer.innerHTML = todoElements.join("");
});


todoContainer.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
      const todoItem = e.target.closest(".todo_item");
      todoItem.classList.toggle("todo_item--completed", e.target.checked);
    }
  });
  
  
  todoContainer.addEventListener("click", (e) => {
    if (e.target.closest(".todo_delete_button")) {
      const todoItem = e.target.closest(".todo_item");
      todoItem.remove();
    }
  });


  