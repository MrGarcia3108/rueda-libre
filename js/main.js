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

        let tarifa;

        switch (tipo + " " + plan) {
            case "urbana hora":
                tarifa = urbanaHora;
                break;
            case "urbana medio dia":
                tarifa = urbanaMedioDia;
                break;
            case "urbana dia completo":
                tarifa = urbanaDiaCompleto;
                break;
            case "montaña hora":
                tarifa = monHora;
                break;
            case "montaña medio dia":
                tarifa = monMedioDia;
                break;
            case "montaña dia completo":
                tarifa = monDiaCompleto;
                break;
            case "electrica hora":
                tarifa = electricaHora;
                break;
            case "electrica medio dia":
                tarifa = electricaMedioDia;
                break;
            case "electrica dia completo":
                tarifa = electricaDiaCompleto;
                break;
            default:
                console.warn("Tipo o plan invalido");
                continue;
        }

        const subtotal = tarifa * cantidad;
        let descuento = 0;

        if (tipo === "urbana" && dia === "martes") {
            descuento = subtotal - Math.ceil(cantidad / 2) * tarifa;
        } else if (tipo === "electrica" &&
            (dia === "lunes" || dia === "martes" ||
             dia === "miercoles" || dia === "jueves")) {
            descuento = subtotal * 0.20;
        }

        const total = subtotal - descuento;
        const promocion = descuento > 0 ? "Si" : "No";

        const cotizacion = `
        Tipo de bicicleta: ${tipo}
        Plan: ${plan}
        Cantidad: ${cantidad}
        Dia: ${dia}
        Subtotal: $${subtotal.toLocaleString("es-CO")}
        Descuento: $${descuento.toLocaleString("es-CO")}
        Total: $${total.toLocaleString("es-CO")}
        Promocion aplicada: ${promocion}
        `;

        console.log(cotizacion);
        alert(cotizacion);

    } else if (opcion !== "salir") {
        console.warn("Opcion invalida");
    }

} while (opcion !== "salir");