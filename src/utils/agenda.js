// Convierte minutos desde medianoche a formato HH:MM
export function hora(minutos) {
  const hh = String(Math.floor(minutos / 60)).padStart(2, '0');
  const mm = String(minutos % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function duracion(concierto) {
  return concierto.fin - concierto.inicio;
}

export function solapan(a, b) {
  return a.inicio < b.fin && a.fin > b.inicio;
}

export function motivoRechazo(agenda, candidato) {
  for (const item of agenda) {
    if (item.id === candidato.id) {
      return `El concierto ${candidato.artista} ya esta en la agenda.`;
    }
    if (solapan(item, candidato)) {
      return `Solapa con ${item.artista} (${hora(item.inicio)} - ${hora(item.fin)}).`;
    }
  }
  return '';
}

/* Accion sin retorno util: registra eventos de agenda en consola */
export function registrarLog(mensaje) {
  console.log(`[Agenda] ${mensaje}`);
}

export function minutosTotales(agenda) {
  let total = 0;
  for (const item of agenda) {
    total += duracion(item);
  }
  return total;
}

export function filtrar(conciertos, texto, genero) {
  const textoLimpio = (texto ?? '').trim().toLowerCase();
  const generoLimpio = (genero ?? 'todos').toLowerCase();

  const filtrados = conciertos.filter((c) => {
    const coincideArtista =
      textoLimpio === '' || c.artista.toLowerCase().includes(textoLimpio);
    const coincideGenero =
      generoLimpio === 'todos' || c.genero.toLowerCase() === generoLimpio;
    return coincideArtista && coincideGenero;
  });

  return [...filtrados].sort((a, b) => a.inicio - b.inicio);
}

export function agregar(agenda, candidato) {
  const motivo = motivoRechazo(agenda, candidato);
  if (motivo !== '') {
    registrarLog(`Rechazado: ${motivo}`);
    return { agenda, mensaje: motivo };
  }

  const nuevaAgenda = [...agenda, candidato];
  registrarLog(`Anadido: ${candidato.artista}`);
  return {
    agenda: nuevaAgenda,
    mensaje: `Anadido: ${candidato.artista}`
  };
}

export function quitar(agenda, id) {
  const nuevaAgenda = agenda.filter((item) => item.id !== id);
  registrarLog(`Eliminado ID: ${id}`);
  return nuevaAgenda;
}
