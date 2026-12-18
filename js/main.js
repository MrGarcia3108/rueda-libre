const urbanaHora = 10000;
const urbanaMedioDia = 30000;
const urbanaDiaCompleto = 50000;

const monHora = 15000;
const monMedioDia = 45000;
const monDiaCompleto = 70000;

const electricaHora = 25000;
const electricaMedioDia = 70000;
const electricaDiaCompleto = 110000;

console.table([
    {bicicleta: "urbana", hora: urbanaHora, medioDia: urbanaMedioDia, diaCompleto: urbanaDiaCompleto},
    {bicicleta: "montaña", hora: monHora, medioDia: monMedioDia, diaCompleto: monDiaCompleto},
    {bicicleta: "electrica", hora: electricaHora, medioDia: electricaMedioDia, diaCompleto: electricaDiaCompleto}
]);

function obtenerTarifa(tipo, plan) {
    switch (tipo + " " + plan) {
        case "urbana hora":
            return urbanaHora;
        case "urbana medio dia":
            return urbanaMedioDia;
        case "urbana dia completo":
            return urbanaDiaCompleto;
        case "montaña hora":
            return monHora;
        case "montaña medio dia":
            return monMedioDia;
        case "montaña dia completo":
            return monDiaCompleto;
        case "electrica hora":
            return electricaHora;
        case "electrica medio dia":
            return electricaMedioDia;
        case "electrica dia completo":
            return electricaDiaCompleto;
        default:
            return 0;
    }
}

function aplicarPromocion(subtotal, tipo, dia, cantidad) {
    if (tipo === "urbana" && dia === "martes") {
        return subtotal - Math.ceil(cantidad / 2) * (subtotal / cantidad);
    } else if (tipo === "electrica" &&
        (dia === "lunes" || dia === "martes" ||
         dia === "miercoles" || dia === "jueves")) {
        return subtotal * 0.20;
    }
    return 0;
}
function cotizar(tipo, plan, cantidad = 1, dia = "lunes") {
    const tarifa = obtenerTarifa(tipo, plan);
    const subtotal = tarifa * cantidad;
    const descuento = aplicarPromocion(subtotal, tipo, dia, cantidad);
    return subtotal - descuento;
}

function formatearPesos(valor) {
    const texto = String(valor);
    let resultado = "";
    let contador = 0;
    for (let i = texto.length - 1; i >= 0; i--) {
        if (contador === 3) {
            resultado = "." + resultado;
            contador = 0;
        }
        resultado = texto[i] + resultado;
        contador++;
    }
    return `$${resultado}`;
}

console.assert(cotizar("urbana", "hora", 3, "martes") === 20000);
console.assert(cotizar("electrica", "dia completo", 1, "miercoles") === 88000);
console.assert(cotizar("electrica", "medio dia", 2, "viernes") === 140000);
console.assert(cotizar("montaña", "hora", 2, "martes") === 30000);
console.assert(cotizar("urbana", "medio dia") === 30000);
console.assert(cotizar("electrica", "hora") === 20000);

function menu() {
    let opcion;
    do {
        opcion = (prompt("Escribe cotizar o salir") || "salir").toLowerCase();
        if (opcion === "cotizar") {
            const tipo = (prompt("Bicicleta: urbana, montaña o electrica") || "").toLowerCase();
            const plan = (prompt("Plan: hora, medio dia o dia completo") || "").toLowerCase();
            const cantidad = Number(prompt("Cantidad de bicicletas"));
            const dia = (prompt("Dia de la semana") || "").toLowerCase();
            if (Number.isNaN(cantidad) || cantidad < 1) {
                console.warn("Cantidad invalida");
                continue;
            }
            if (dia !== "lunes" && dia !== "martes" &&
                dia !== "miercoles" && dia !== "jueves" &&
                dia !== "viernes" && dia !== "sabado" &&
                dia !== "domingo") {
                console.warn("Dia invalido");
                continue;
            }
            const tarifa = obtenerTarifa(tipo, plan);
            if (tarifa === 0) {
                console.warn("Tipo o plan invalido");
                continue;
            }

            const subtotal = tarifa * cantidad;
            const total = cotizar(tipo, plan, cantidad, dia);
            const descuento = subtotal - total;
            const promocion = descuento > 0 ? "Si" : "No";

            const cotizacion = `
            Tipo de bicicleta: ${tipo}
            Plan: ${plan}
            Cantidad: ${cantidad}
            Dia: ${dia}
            Subtotal: ${formatearPesos(subtotal)}
            Descuento: ${formatearPesos(descuento)}
            Total: ${formatearPesos(total)}
            Promocion aplicada: ${promocion}
            `;

            console.log(cotizacion);
            alert(cotizacion);
        } else if (opcion !== "salir") {
            console.warn("Opcion invalida");
        }
    } while (opcion !== "salir");
}
menu();