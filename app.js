//selecting the input 
let titleEl = document.getElementById('title');

//selecting the ulist
let listEl = document.getElementById('list');

//selecting the button for event trigger
let addButtonEl = document.getElementById('add-btn');

 addButtonEl.addEventListener('click', function() {

   //extracting the value from the input
    let titleText = titleEl.value;

    //creating the li for appending it
    let li = document.createElement('li');

    //inserting the text into the li from input value
    li.innerText = titleText;

      //appending the newly created li
    listEl.appendChild(li);

   //clearing the input field after adding the item
    titleEl.value='';

    //removing the li when clicked
      li.addEventListener('click', function() {
         li.remove();
      });

 });