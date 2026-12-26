// Simulador de red de sensores: Nodos sensores que reportan temperatura y batería.
const elementos = [
  { nombre: "Elemento A", valor: 82 },
  { nombre: "Elemento B", valor: 64 },
  { nombre: "Elemento C", valor: 91 },
];
function clasificar(v) { return v >= 80 ? "alto" : v >= 50 ? "medio" : "bajo"; }
function resumen(lista) {
  const media = lista.reduce((s, e) => s + e.valor, 0) / lista.length;
  return { total: lista.length, media: media.toFixed(1),
           mejor: lista.reduce((a, b) => a.valor > b.valor ? a : b).nombre };
}
for (const e of elementos) console.log(e.nombre, e.valor, clasificar(e.valor));
console.log(resumen(elementos));
