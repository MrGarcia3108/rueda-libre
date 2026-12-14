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
    {bicicleta: "Eléctrica", hora: electricaHora, medioDia: electricaMedioDia, diaCompleto: electricaDiaCompleto}
]);

const tipo = "Eléctrica";
const plan = "Medio día";
let cantidad = 2;

const total = electricaMedioDia * cantidad;

console.log(`
Tipo de bicicleta: ${tipo}
Plan: ${plan}
Cantidad: ${cantidad}
Total: $${total.toLocaleString("es-CO")}
`);