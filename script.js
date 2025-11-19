document.addEventListener("DOMContentLoaded", ()=>{
    const form = document.querySelector(".form");
    const input = document.querySelector(".input");
    const button = document.querySelector(".button");
    const ul = document.querySelector(".ul");
    let editMode = false;
    let editTarget = null;

    

    button.addEventListener("click", (e)=>{
        e.preventDefault();
        const text = input.value.trim();
        if( text ){

            if( editMode ){
                
                editTarget.firstChild.textContent = text;
                editMode = false;
                button.innerText = "Add";
                editTarget = null;
                input.value = "";
            }
            else{
                addItem(text);
            input.value = "";
            }
        }
        else{
          alert("Please enter an item");
        }
       
    })

    function editItem(parent){
       editMode = true;
       input.value = parent.firstChild.textContent;
       
       button.innerText = "Edit";
       input.focus();


    }



    function addItem(text){
      
       const li = document.createElement("li");
       const edit = document.createElement("button");
       const remove = document.createElement("button");
       edit.innerText = "✏️";
       remove.innerText = "❌";
       
       li.innerHTML = `<span>${text}</span>`;

       ul.appendChild(li);
       li.appendChild(edit);
       li.appendChild(remove);

       li.addEventListener("click", (event)=>{

        if( event.target.tagName === "BUTTON" ){
            if( event.target.innerText === "✏️"){
            editTarget = event.target.parentNode;
            editItem(event.target.parentNode);
            }
            else if( event.target.innerText === "❌"){
                event.target.parentNode.remove();
                
            }
        }
       })
       
    }

       
})