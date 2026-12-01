const visor = document.querySelector("#visor");
const titulo = document.querySelector("#titulo-obra");
const imagenes = document.querySelector("#imagenes");

for (const obra of document.querySelectorAll(".piece")) {
  obra.addEventListener("click", function (evento) {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    titulo.textContent = obra.querySelector("h3").textContent;
    imagenes.replaceChildren();
    for (const archivo of obra.dataset.galeria.split(" ")) {
      const imagen = document.createElement("img");
      imagen.src = archivo + ".jpg";
      imagen.alt = archivo.startsWith("ficha") ? "Ficha de proceso de " + titulo.textContent : titulo.textContent;
      imagenes.append(imagen);
    }
    visor.showModal();
    visor.scrollTop = 0;
  });
}

document.querySelector("#cerrar").addEventListener("click", function () {
  visor.close();
});
