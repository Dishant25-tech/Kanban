let taskData = {};

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const columns = [todo, progress, done];
let dragElement = null;

function updateCount() {
    columns.forEach((col) => {
        if (!col) return;

        const tasks = col.querySelectorAll('.task');
        const count = col.querySelector('.right');

        taskData[col.id] = Array.from(tasks).map((task) => ({
            title: task.querySelector('h2').innerText,
            desc: task.querySelector('p').innerText,
        }));

        localStorage.setItem('tasks', JSON.stringify(taskData));
        count.innerText = tasks.length;
    });
}

function addtask(title, desc, column) {
    if (!column || !title.trim()) return null;

    const div = document.createElement('div');
    div.classList.add('task');
    div.setAttribute('draggable', 'true');
    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button type="button">Delete</button>
    `;

    column.appendChild(div);

    div.addEventListener('dragstart', () => {
        dragElement = div;
    });

    const deleteBtn = div.querySelector('button');
    deleteBtn.addEventListener('click', () => {
        div.remove();
        updateCount();
    });

    updateCount();
    return div;
}

function addDrageventsOnColumn(column) {
    if (!column) return;

    column.addEventListener('dragover', (e) => {
        e.preventDefault();
        column.classList.add('hover-over');
    });

    column.addEventListener('dragleave', () => {
        column.classList.remove('hover-over');
    });

    column.addEventListener('drop', (e) => {
        e.preventDefault();
        if (dragElement && dragElement.parentElement !== column) {
            column.appendChild(dragElement);
        }
        column.classList.remove('hover-over');
        updateCount();
    });
}

if (localStorage.getItem('tasks')) {
    const data = JSON.parse(localStorage.getItem('tasks'));
    taskData = data;

    Object.entries(data).forEach(([colId, tasks]) => {
        const column = document.querySelector(`#${colId}`);
        if (!column) return;

        tasks.forEach((task) => {
            addtask(task.title, task.desc, column);
        });
    });
}

addDrageventsOnColumn(todo);
addDrageventsOnColumn(progress);
addDrageventsOnColumn(done);

const toggleModalButton = document.querySelector('#toggle-modal');
const modalBg = document.querySelector('.modal .bg');
const modal = document.querySelector('.modal');
const addTaskBtn = document.querySelector('#add-new-task');
const taskTitleInput = document.querySelector('#task-title-input');
const taskDescInput = document.querySelector('#task-desc-input');

toggleModalButton.addEventListener('click', () => {
    modal.classList.toggle('active');
});

modalBg.addEventListener('click', () => {
    modal.classList.remove('active');
});

addTaskBtn.addEventListener('click', () => {
    const taskTitle = taskTitleInput.value;
    const taskDesc = taskDescInput.value;

    addtask(taskTitle, taskDesc, todo);

    modal.classList.remove('active');
    taskTitleInput.value = '';
    taskDescInput.value = '';
});

