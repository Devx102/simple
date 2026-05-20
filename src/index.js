const input = document.getElementById("input");

const addBtn = document.getElementById("btn");

const temp = document.getElementById("template");





const div = document.getElementById("div");

addBtn.addEventListener("click", () => {
  const value = input.value;
  
  const clone = temp.content.cloneNode(true);

  const deleteBtn= clone.querySelector('img')

  deleteBtn.addEventListener('click',() => {
    deleteBtn.parentElement.remove();
  })

  const checkBox =clone.querySelector('input');



  const lis = clone.querySelector('span')
   lis.textContent = value;

     checkBox.addEventListener('click',() => {
    if(checkBox.checked){
        lis.style.textDecoration='line-through'
    }else{
        lis.style.textDecoration = "none";
    }
  })

    div.appendChild(clone);

     input.value = "";
  console.log("hope");

  
});

