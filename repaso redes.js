const paquetes = [120, 850, 45, 1200];
const limiteMbps = 500;

function analizarTrafico(mbps) {
  if (mbps > limiteMbps) {
    return `${mbps} Mbps -> Saturacion alta`;
  }
  return `${mbps} Mbps -> Consumo normal`;
}

for (let i = 0; i < paquetes.length; i++) {
  console.log(analizarTrafico(paquetes[i]));
}