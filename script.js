const shoppingList = document.querySelector('.shopping-list');
const shoppingForm = document.querySelector('.shopping-form');
const filterButtons = document.querySelectorAll(".filter-buttons button");
const clearButton = document.querySelector(".clear");

document.addEventListener('DOMContentLoaded',function() {
    loadItems(); 
    updateState();
    shoppingForm.addEventListener("submit",handleFormSubmit);
    for (let button of filterButtons) {
        button.addEventListener("click",handleFliterSelecton);
    }
    clearButton.addEventListener("click",clear);
});
function clear() {
    shoppingList.innerHTML = "";
    localStorage.clear("shoppingList");
    updateState();
}
function updateState() {
    const filterBtn = document.querySelector(".filter-buttons");
    const isEmpty = shoppingList.querySelectorAll("li").length === 0;
    const alert = document.querySelector(".alert");
    alert.classList.toggle("d-none", !isEmpty);
    clearButton.classList.toggle("d-none", isEmpty);
    filterBtn.classList.toggle("d-none", isEmpty);
}

function saveToLS() {
    const liste = [];
    const li_items = shoppingList.querySelectorAll("li");
    for (let li of li_items) {
        const id = li.getAttribute("item-id");
        const name = li.querySelector(".item-name").textContent;
        const completed = li.hasAttribute("item-completed");
        liste.push({id, name, completed});
    }
    localStorage.setItem("shoppingList", JSON.stringify(liste));
}

function loadItems() {
    const items = JSON.parse(localStorage.getItem("shoppingList")) || [];

       shoppingList.innerHTML = "";
       
    for (let item of items) {
        const li = createItemElement(item);
        shoppingList.appendChild(li);
    }
    }
    function addItem(input) {
        const id = generateId();
    
        console.log(id);    
        const newItem =createItemElement({  
            id,            
            name: input.value,
            completed: false
        });
        shoppingList.appendChild((newItem));
        input.value = "";
        updateFilterItems();
        saveToLS();
        updateState();
    }
    function createItemElement(item) {
        //checkbox
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.classList.add('form-check-input');
        input.checked = item.completed;
        input.addEventListener('change', toggleCompleted);
        //item
        const div = document.createElement('div');
        div.textContent = item.name;
        div.classList.add('item-name');
        div.addEventListener('click', openEditMode);
        div.addEventListener('blur', closeEditMode);
        div.addEventListener('keydown', cancelEnter);
        //delete icon
        const deleteIcon = document.createElement('i');
        deleteIcon.classList.add("fs-3", "bi", "bi-x", "text-danger", "delete-icon");
        deleteIcon.addEventListener('click',removeItem);
        // li
        const li = document.createElement('li');
        li.className ="border rounded p-2 mb-1";
        li.setAttribute("item-id", item.id);
        li.toggleAttribute("item-completed", item.completed);

        li.appendChild(input);
        li.appendChild(div);
        li.appendChild(deleteIcon);

        return li;
    }
    function generateId() { 
        return Date.now().toString();
    }
    function handleFormSubmit(e) {
        e.preventDefault();
        const input = document.getElementById('item_name');
        if (input.value.trim().length === 0) {
            alert('Please enter an item name'); 
            return;
        }
        addItem(input); 
    }
    function toggleCompleted(e) {
        const li = e.target.parentElement;
        li.toggleAttribute("item-completed", e.target.checked);
        updateFilterItems();
        saveToLS();
    }
    function removeItem(e) {
        const li = e.target.parentElement;
        shoppingList.removeChild(li);
        saveToLS();
        updateState();
    }
    function openEditMode(e) {
        const li = e.target.parentElement;
        if (li.hasAttribute("item-completed")== false) {
            e.target.contentEditable = true;
        }
    }
    function closeEditMode(e) {
        e.target.contentEditable = false;
        saveToLS();
    }
    function cancelEnter(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            closeEditMode(e);
        }
    }
    function handleFliterSelecton(e) {
        const filterBtn = e.target;
        for (let button of filterButtons) {
            button.classList.add("btn-secondary");
            button.classList.remove("btn-primary");
        }
        filterBtn.classList.add("btn-primary");
        filterBtn.classList.remove("btn-secondary");

        filterItems(filterBtn.getAttribute("item-filter"));
    }
    function filterItems(filterType) {
        const li_items = shoppingList.querySelectorAll("li");
        for (let li of li_items) {
            li.classList.remove("d-none");
            li.classList.remove("d-block");

            const completed = li.hasAttribute("item-completed");
            if (filterType === "completed") {
                li.classList.toggle(completed? "d-flex" : "d-none");
            } else if (filterType === "incomplete") {
                li.classList.toggle(completed? "d-none" : "d-flex");
            } else {
                li.classList.toggle("d-flex");
            }
        }
    }
    function updateFilterItems() {
        const activeFilter = document.querySelector(".btn-primary[item-filter]");
        filterItems(activeFilter.getAttribute("item-filter"));
    }


