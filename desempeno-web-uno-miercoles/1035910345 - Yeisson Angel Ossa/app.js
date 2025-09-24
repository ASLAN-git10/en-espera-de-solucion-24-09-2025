//Primer paso.
let nombreProducto = "laptop Gamer";
let stockProducto = 10;
let precioProducto = 1500;

function mostrarInventario() {
    console.log("Producto: " + "|" + nombreProducto + "|" + stockProducto + "|" + precioProducto)
}

//Segundo paso.
const registrarVenta = function (cantidadVendida) {
    if (cantidadVendida <= stockProducto) {
        stockProducto -= cantidadVendida;
        console.log("venta exitosa. " + "Se vendieron" + " " + cantidadVendida + " unidades de " + nombreProducto + "stock restante " + stockProducto)
    }
}

const reponerStock = (cantidadRespuesta) => {
    stockProducto += cantidadRespuesta
    console.log("Stock respuesto. Se añadieron " + cantidadRespuesta + " unidades. Stock total: " + stockProducto)

}


//Tercer paso.
const simularVentas = (numeroDeVentas) => {
    for (let i = 0; i < numeroDeVentas; i++) {
        registrarVenta(1)
    }
}

function revisarStock() {
    if (stockProducto == 0) {
        console.log("ALERTA CRITICA: Producto agotado")
    } else if (stockProducto > 0 && stockProducto < 5) {
        console.log("Advertencia: Stock bajo. Quedan solo " + stockProducto + " unidades.")

        if (precioProducto > 1000) {
            console.log("Este es un producto de alto valor. sugerir reposición inmediata.")
        } else {
            console.log("El stock del producto se encuentra en un nivel saludable.")
        }
    }
}

//Cuarto paso.
function clasificarProducto() {
    switch (true) {
        case precioProducto > 2000:
            console.log("Clasificación: Producto Premium")
            break
        case precioProducto > 500:
            console.log("Clasificación: Producto de Gama Media")
            break
        default:
            console.log("Clasificación: Producto de entrada")
    }
}
function jornadaDeGestion() {
    do {
        mostrarInventario()
        revisarStock()
        registrarVenta(1)
        console.log("--- Fin del cliclo de revision. ---")
    } while (stockProducto > 0);

    console.log("Fin de la jornada. El producto se ha agotado.")

}

registrarVenta(3)
reponerStock(5)
mostrarInventario()


simularVentas(7)
revisarStock()
