const todoform = document.getElementById('form-id');
const todotext = document.getElementById('task');
const todolist = document.getElementById('list');

let todos = [];

todoform.addEventListener('submit', function (event) {
    event.preventDefault();

    const tasktext = todotext.value.trim(); // correct property

    if (tasktext !== '') {
        addTodo(tasktext);
        todotext.value = '';   // clear input
    }
});

function addTodo(tasktext) {
    todos.push(tasktext);

    const li = document.createElement('li');
    li.textContent = tasktext;
    todolist.appendChild(li);

    console.log(todos);
}

