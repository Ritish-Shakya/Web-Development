function addTask() {
    const input = document.getElementById('inputTask');
    const taskText = input.value.trim();

    if (taskText === "") return;

    const newTask = document.createElement('li');
    newTask.textContent = taskText;

    const deletebtn = document.createElement('button');
    deletebtn.textContent = "Delete";

    deletebtn.onclick = function () {
        newTask.remove();
    };

    newTask.appendChild(deletebtn);

    document.getElementById('taskList').appendChild(newTask);

    input.value = "";
}