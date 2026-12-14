const unamilla = 0.621371;
const segundosYhoras = 60;
//millas = kilómetros × 0,621371
function recorridos(kilometros) {
    const convertirMillas = (kilometros * unamilla)
    const redondearMillas = convertirMillas.toFixed(2)
    const resultMillas = Number(redondearMillas)
    return `Recorrido: ${kilometros}km (${resultMillas} mil)`
}
//velocidad promedio(km/h) = distancia(km)/tiempo total (h)
function velocidadPromedio(kilometro){
    const convertirVelocidad = kilometro / totalTiempo
    const redondearVelocidad = convertirVelocidad.toFixed(1)
    const resultVelocidad = Number(redondearVelocidad)
    return resultVelocidad
}

    

function minTotales(minutos) {
    const horas = Math.floor(minutos / 60);
    return horas
}
function minRestantes(minTotal) {
    const minHora = Math.floor(minTotal % 60);
    return minHora
}
const resultado = `${recorridos(42.5)} | Duración: ${minTotales(120)} h ${minRestantes(125)} min `

console.log(resultado)


