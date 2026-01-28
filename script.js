const inputBox = document.getElementById('inputText');
const inputBtn = document.getElementById('inputBtn');
const todoList = document.getElementById('todoList');


let editTodo = null;

const addTodo = ()=>{
    const inputTxt = inputBox.value.trim();
    if (inputTxt.length <= 0){
        alert("You must write something for to do....")
        return false;
    }

    if(inputBtn.value === "Update"){
        editTodo.target.previousElementSibling.innerHTML = inputTxt;
        inputBtn.value = "Add";
        inputBox.value = "";
    }


   else{
   //p tag creating 
        const li = document.createElement("li");
        const p = document.createElement("p");
        p.innerHTML = inputTxt;
        li.appendChild(p);
        
    // edit button creating
        const editBtn = document.createElement("button")
        editBtn.classList.add("btn", "edit")
        editBtn.innerText = "Edit";
        li.appendChild(editBtn);
    
    // delete button creating
        const deleteBtn = document.createElement("button")
        deleteBtn.classList.add("btn", "delete")
        deleteBtn.innerText = "Remove";
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
        inputBox.value = "";
   }
}

const updateTodo = (e)=>{
    if(e.target.innerHTML === "Remove"){
        todoList.removeChild(e.target.parentElement)
    }

    if(e.target.innerHTML === "Edit"){
        inputBox.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        inputBtn.value = "Update";
        editTodo = e;
    }
}


todoList.addEventListener('click', updateTodo);
inputBtn.addEventListener('click', addTodo);
