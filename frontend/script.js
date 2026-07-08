const api = "http://127.0.0.1:8000";

loadTasks();

function addTask(){

let task={
title:document.getElementById("title").value,
description:document.getElementById("description").value,
priority:document.getElementById("priority").value,
status:document.getElementById("status").value
};

fetch(api+"/tasks/add/",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(task)
})
.then(response=>response.json())
.then(data=>{
alert(data.message);
clearForm();
loadTasks();
})
.catch(error=>console.log(error));

}

function loadTasks(){

fetch(api+"/tasks/")
.then(response=>response.json())
.then(data=>{

let output="";

data.forEach(task=>{

output+=`
<div class="card">

<h3>${task.title}</h3>

<p>${task.description}</p>

<p><b>Priority :</b> ${task.priority}</p>

<p><b>Status :</b> ${task.status}</p>

<button class="update" onclick="editTask('${task._id}','${task.title}','${task.description}','${task.priority}','${task.status}')">
Update
</button>

<button class="delete" onclick="deleteTask('${task._id}')">
Delete
</button>

</div>
`;

});

document.getElementById("tasks").innerHTML=output;

});

}

function deleteTask(id){

fetch(api+"/tasks/delete/"+id+"/",{
method:"DELETE"
})
.then(response=>response.json())
.then(data=>{
alert(data.message);
loadTasks();
});

}

function editTask(id,title,description,priority,status){

document.getElementById("title").value=title;
document.getElementById("description").value=description;
document.getElementById("priority").value=priority;
document.getElementById("status").value=status;

document.querySelector("button").innerHTML="Update Task";

document.querySelector("button").onclick=function(){

updateTask(id);

};

}

function updateTask(id){

let task={
title:document.getElementById("title").value,
description:document.getElementById("description").value,
priority:document.getElementById("priority").value,
status:document.getElementById("status").value
};

fetch(api+"/tasks/update/"+id+"/",{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(task)

})

.then(response=>response.json())

.then(data=>{

alert(data.message);

document.querySelector("button").innerHTML="Add Task";

document.querySelector("button").onclick=addTask;

clearForm();

loadTasks();

});

}

function clearForm(){

document.getElementById("title").value="";
document.getElementById("description").value="";
document.getElementById("priority").value="High";
document.getElementById("status").value="Pending";

}