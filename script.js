let todos = JSON.parse(localStorage.getItem("todos")) || [];
renderTodo();
function addTodo(){
    let input = document.getElementById("taskInput");
    let task = input.value.trim();
    if(task===""){
        alert("Please enter a task.");
        return;
    }
    todos.push({
        text:task,
        completed:false
    });
    input.value="";
    saveData();
    renderTodo();
}
function renderTodo(){
    let list=document.getElementById("taskList");
    list.innerHTML="";
    todos.forEach(function(todo,index){
        let li=document.createElement("li");
        li.innerHTML=`
        <input
        type="checkbox"
        ${todo.completed ? "checked" : ""}
        onchange="toggleTask(${index})">
        <span class="task-text ${todo.completed ? "completed" : ""}">
        ${todo.text}
        </span>
        <div class="action-buttons">
        <button onclick="editTask(${index})">
        Edit
        </button>
        <button onclick="deleteTask(${index})">
        Delete
        </button>
        </div>
        `;
        list.appendChild(li);
    });
}
function deleteTask(index){
    todos.splice(index,1);
    saveData();
    renderTodo();
}
function editTask(index){
    let updatedTask=prompt("Edit Task",todos[index].text);
    if(updatedTask===null){
        return;
    }
    updatedTask=updatedTask.trim();
    if(updatedTask===""){
        alert("Task cannot be empty.");
        return;
    }
    todos[index].text=updatedTask;
    saveData();
    renderTodo();
}
function toggleTask(index){
    todos[index].completed=!todos[index].completed;
    saveData();
    renderTodo();
}
function saveData(){
    localStorage.setItem("todos",JSON.stringify(todos));

}