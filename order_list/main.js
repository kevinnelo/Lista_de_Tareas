const input = document.querySelector('input');
const addBtn = document.querySelector('.btn-add');
const ul = document.querySelector('ul');

addBtn.addEventListener('click', (e) => {
    e.preventDefault();//Previene que caundo se agrega una nueva tarea, no se recargue la pagina
    

    const text = input.value;//Lo que provoca esto es que al seleccionar el boton, se va agarrar el valor que esta en el imput y lo va guardar aqui

    const li = document.createElement('li');//Crea un elemento li
    const p = document.createElement('p');//Crea un elemento p
    p.textContent = text;//El contenido del parrafo va a ser igual al texto que se ingreso en el input

    li.appendChild(p);//El elemento li va a tener un hijo que es el parrafo
    li.appendChild(addDeleteBtn());//llama la funcion y crea el boton en cada li
    ul.appendChild(li);//El elemento ul va a tener un hijo que es el li

    input.value="";//Esto funciona para que al registar una tarea, el input se limpie cada vez que se agrega una nueva
})

function addDeleteBtn(){
    const deleteBtn = document.createElement('button');

    deleteBtn.textContent = 'X';

    //Boton para eliminar la tarea 
    deleteBtn.addEventListener('click', (e) => {
        const item = e.target.parentElement; //Cuando se selecciona el boton, no se elimina como tal el boton, si no que aqui se selecciona el nodo padre que en este caso contiene al boton  
        ul.removeChild(item); //Para eliminar en DOM, se tiene que eliminar desde si nodo padre, que en este caso seria el ul que contiene todos los li
});
return deleteBtn;
}

