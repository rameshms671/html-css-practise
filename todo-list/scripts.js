const todoList = [];

const addTodoTask = () => {
  const todoInput = document.querySelector('.js-todo-input');
  const todoDate = document.querySelector('.js-todo-date');

  todoList.push(
    {
      task: todoInput.value,
      date: todoDate.value
    }
  )

  renderTodoList();
  todoInput.value = '';
}

const renderTodoList = () => {
    const todoListContainer = document.querySelector('.js-todo-list');
    let todoListHtml = '';

    for(let i = 0; i < todoList.length; i++){
      const todoObject = todoList[i];
      todoListHtml+= `
        <p>${todoObject.task}</p>
        <p>${todoObject.date}</p>
        <button class="delete-button" onclick="todoList.splice(${i}, 1);renderTodoList();">Delete</button>
      `;
    }

    todoListContainer.innerHTML = todoListHtml;
}