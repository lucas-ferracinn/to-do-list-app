function addTask() {
    const input = document.getElementById('taskInput');
    const priority = document.getElementById('prioritySelect').value;
    const list = document.getElementById('taskList');

    if (input.value.trim() === '') return;

    const li = document.createElement('li');
    li.classList.add(priority);

    li.innerHTML = `
        ${input.value}
        <button onclick="completeTask(this)">Concluir</button>
    `;

    list.appendChild(li);
    input.value = '';
}

function completeTask(button) {
    const li = button.parentElement;
    li.classList.toggle('completed');
}
