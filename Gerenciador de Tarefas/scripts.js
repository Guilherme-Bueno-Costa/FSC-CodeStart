const inputElement = document.querySelector(".input-task-content");
const addButtonTask = document.querySelector(".new-task-button");
const assignedTaskContainer = document.querySelector(
  ".assigned-task-container"
);

// Validation
const validateInput = () => inputElement.value.trim().length > 0; //.trim() serve para garantir que nem mesmo se o usuario clicar em espaço ele sera validado

// Deixar vermelho caso invalido
const handleAddTask = () => {
  const inputIsValid = validateInput();

  if (!inputIsValid) {
    return inputElement.classList.add("error");
  }

  //   Adicionar a task,
  const assignedTask = document.createElement("div");
  assignedTask.classList.add("task-item");

  const taskContent = document.createElement("p");

  const deleteItem = document.createElement("i");
  deleteItem.classList.add("fa-solid");
  deleteItem.classList.add("fa-trash");

  taskContent.innerText = inputElement.value;

  //   Atribuindo a div, p e i para a assigned-task-container
  assignedTask.prepend(taskContent); //prepend() coloca no começo e appendChild no final
  assignedTask.appendChild(deleteItem);
  assignedTaskContainer.prepend(assignedTask);

  //   Deletar task
  deleteItem.addEventListener("click", (event) => {
    event.stopPropagation();
    assignedTask.remove();
  });

  inputElement.value = "";

  //   Riscar e reordenar task
  assignedTask.addEventListener("click", () => {
    const completedTask = taskContent.classList.contains("finished-task");

    if (!completedTask) {
      taskContent.classList.add("finished-task");
      assignedTaskContainer.appendChild(assignedTask); //como o appendChild() manda pro final, estamos reaplicando em cima do prepend par ale ir ao fim da fila
    } else {
      taskContent.classList.remove("finished-task");
      assignedTaskContainer.prepend(assignedTask);
    }
  });
};

// Retirar o vermelho enquanto digita
const handleInputChange = () => {
  const inputIsValid = validateInput();

  if (validateInput) {
    inputElement.classList.remove("error");
  }
};

addButtonTask.addEventListener("click", () => {
  handleAddTask();
});

inputElement.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    return handleAddTask();
  }
});

inputElement.addEventListener("change", () => handleInputChange());
