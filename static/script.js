function mostrarMasSamsung() {
    const productos = document.getElementById("masSamsung");

    if (productos.style.display === "none") {
        productos.style.display = "flex";
        productos.style.flexWrap = "wrap";
        productos.style.gap = "20px";
    } else {
        productos.style.display = "none";
    }
}