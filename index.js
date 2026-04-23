import { videoSystem } from "./manager/videoSystem.js";
import { Movie } from "./entities/movie.js";
import { Serie } from "./entities/serie.js";
import { Person } from "./entities/person.js";

// MENSAJES
function mostrarMensaje(texto, ok = true) {
  const div = document.getElementById("mensaje");
  div.textContent = texto;
  div.style.color = ok ? "green" : "red";
}

// RENDER
function renderProducciones() {
  const lista = document.getElementById("listaProducciones");
  lista.innerHTML = "";

  for (const p of videoSystem.productions) {
    const li = document.createElement("li");
    li.textContent = p.toString();

    const btn = document.createElement("button");
    btn.textContent = "Eliminar";

    btn.onclick = () => {
    videoSystem._actorProductions.forEach(map => map.delete(p));
    videoSystem._directorProductions.forEach(set => set.delete(p));
    videoSystem._categoryProductions.forEach(set => set.delete(p));

    // eliminar producción
    videoSystem._productions.delete(p.title);

    mostrarMensaje("Producción eliminada correctamente");
    renderProducciones();
    };
  }
}

// CREAR PRODUCCIÓN
document.getElementById("formCrear").addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const tipo = document.getElementById("tipo").value;

  if (!titulo) {
    mostrarMensaje("Título obligatorio", false);
    return;
  }

  try {
    let prod;

    if (tipo === "movie") {
      prod = new Movie(titulo, new Date());
    } else {
      prod = new Serie(titulo, new Date());
    }

    videoSystem.addProduction(prod);

    mostrarMensaje("Producción creada correctamente");
    renderProducciones();
  } catch (e) {
    mostrarMensaje(e.message, false);
  }
});

// ASIGNAR ACTOR
document.getElementById("btnAsignar").onclick = () => {
  const nombre = document.getElementById("actorNombre").value;
  const titulo = document.getElementById("tituloAsignar").value;

  try {
    const actor = new Person(nombre, "Apellido", new Date(2000,1,1));

    const prod = [...videoSystem.productions].find(p => p.title === titulo);

    if (!prod) {
      mostrarMensaje("Producción no encontrada", false);
      return;
    }

    videoSystem.assignActor(actor, prod, "Rol");

    mostrarMensaje("Actor asignado correctamente");
  } catch (e) {
    mostrarMensaje(e.message, false);
  }
};

// ASIGNAR DIRECTOR
document.getElementById("btnDirector").onclick = () => {
  const nombre = document.getElementById("directorNombre").value;
  const titulo = document.getElementById("tituloDirector").value;

  try {
    const director = new Person(nombre, "Apellido", new Date(1970,1,1));
    const prod = [...videoSystem.productions].find(p => p.title === titulo);

    if (!prod) {
      mostrarMensaje("Producción no encontrada", false);
      return;
    }

    videoSystem.assignDirector(director, prod);

    mostrarMensaje("Director asignado correctamente");
  } catch (e) {
    mostrarMensaje(e.message, false);
  }
};

// DESASIGNAR ACTOR
document.getElementById("btnDesasignar").onclick = () => {
  const nombre = document.getElementById("actorEliminar").value;
  const titulo = document.getElementById("tituloEliminarActor").value;

  try {
    const prod = [...videoSystem.productions].find(p => p.title === titulo);

    if (!prod) {
      mostrarMensaje("Producción no encontrada", false);
      return;
    }

    const map = videoSystem._actorProductions.get(nombre);

    if (map && map.has(prod)) {
      map.delete(prod);
      mostrarMensaje("Actor desasignado correctamente");
    } else {
      mostrarMensaje("Relación no encontrada", false);
    }

  } catch (e) {
    mostrarMensaje(e.message, false);
  }
};

// INICIAL
renderProducciones();