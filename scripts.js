
function removeText(){
    const list = document.getElementById("myList");
    list.removeChild(list.firstElementChild);
}
function addText(){
    let userInput = prompt("Enter a new item for the list");
    const list = document.getElementById("myList");
    const newElement = document.createElement("li");
    newElement.textContent = userInput;
    list.appendChild(newElement);
}