// En esta lista se  guardaran los nombres ingresados
let amigos = [];
let sorteoRealizado = false; // Controla si ya se sorteó


const input = document.getElementById("amigo");
const lista = document.getElementById("listaAmigos");
const resultado = document.getElementById("resultado");
const btnSortear = document.querySelector(".button-draw");

// Agrega un amigo a la lista
 
function agregarAmigo() {
    let nombre = input.value.trim(); // Elimina espacios extra

    // Si ya hubo sorteo, comenzar nueva lista
    if (sorteoRealizado) {
        amigos = [];
        lista.innerHTML = "";
        resultado.textContent = "";
        sorteoRealizado = false;
        btnSortear.disabled = true; // Desactiva el sorteo hasta que haya mínimo 2 amigos
    }

    // Valida el campo vacio
    if (nombre === "") {
        alert("Por favor, ingresa un nombre.");
        return;
    }

    // Validación: solo letras y espacios. 
    // Se utilizo la expresión regular (regex) que define qué caracteres son válidos.
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
        //El método .test() evalúa si el string nombre cumple el patrón de la regex.
        //Devuelve true si sí cumple, false si no cumple.
        alert("Solo se permiten letras y espacios.");
        return;
    }

    // Validación de no duplicados
    if (amigos.includes(nombre)) {
        alert("Ese nombre ya se agrego.");
        return;
    }

    // Agrega el nombre al arreglo
    amigos.push(nombre);

    // Limpia el input
    input.value = "";

    // Actualiza la lista en pantalla
    mostrarLista();

    // Habilita el botón de sortear si hay al menos 2 nombres
    btnSortear.disabled = amigos.length < 2;
}

// Muestra los nombres en la lista HTML

function mostrarLista() {
    lista.innerHTML = ""; 

    amigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}


  //Sortea un amigo de forma aleatoria
 
function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Debe haber al menos 2 nombres para poder sortear.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    resultado.textContent = `El amigo secreto es: ${amigoSecreto}`;
    sorteoRealizado = true; // Marca que ya se sorteó el amigo
}
