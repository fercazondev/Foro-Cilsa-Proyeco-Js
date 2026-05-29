// ARRAY PRINCIPAL
let publicaciones = [];

// CAPTURAMOS ELEMENTOS
const formulario = document.getElementById("formPublicacion");
const contenedor = document.getElementById("contenedorPublicaciones");
const mensajeError = document.getElementById("mensajeError");

// EVENTO SUBMIT
formulario.addEventListener("submit", function(e){

    // EVITA RECARGAR PAGINA
    e.preventDefault();

    // OBTENER DATOS
    const titulo = document.getElementById("titulo").value;
    const contenido = document.getElementById("contenido").value;
    const categoria = document.getElementById("categoria").value;

    // VALIDACIONES
    if(titulo === "" || contenido === "" || categoria === ""){
        mensajeError.textContent = "Todos los campos son obligatorios";
        return;
    }

    if(contenido.length < 10){
        mensajeError.textContent = "El contenido debe tener mínimo 10 caracteres";
        return;
    }

    mensajeError.textContent = "";

    // CREAR OBJETO
    const nuevaPublicacion = {
        id: Date.now(),
        titulo,
        contenido,
        categoria
    };

    // GUARDAR EN ARRAY
    publicaciones.push(nuevaPublicacion);

    // RENDERIZAR
    mostrarPublicaciones();

    // LIMPIAR FORM
    formulario.reset();

});


// FUNCION RENDER
function mostrarPublicaciones(){

    contenedor.innerHTML = "";

    publicaciones.forEach(function(publicacion){

        contenedor.innerHTML += `
        
        <div class="card publicacion p-3">

            <h3>${publicacion.titulo}</h3>

            <span class="badge bg-primary mb-2">
                ${publicacion.categoria}
            </span>

            <p>${publicacion.contenido}</p>

            <button
                class="btn btn-danger"
                onclick="eliminarPublicacion(${publicacion.id})"
            >
                Eliminar
            </button>

        </div>

        `;
    });

}


// FUNCION ELIMINAR
function eliminarPublicacion(id){

    publicaciones = publicaciones.filter(function(publicacion){
        return publicacion.id !== id;
    });

    mostrarPublicaciones();
}