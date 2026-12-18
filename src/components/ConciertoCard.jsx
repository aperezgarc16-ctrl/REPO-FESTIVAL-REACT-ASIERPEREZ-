import { useRef } from 'react';
import { hora } from '../utils/agenda';

export default function ConciertoCard({ concierto, enAgenda, onAgregar, onInspeccionarDOM }) {
  const cardRef = useRef(null);

  function manejarClick(event) {
    const nodo = cardRef.current;
    const texto = nodo ? nodo.textContent : '';
    const html = nodo ? nodo.innerHTML : '';

    if (onInspeccionarDOM) {
      onInspeccionarDOM({
        id: concierto.id,
        artista: concierto.artista,
        currentTargetTag: event.currentTarget.tagName,
        refMatch: event.currentTarget === nodo,
        textContent: texto,
        innerHTML: html
      });
    }

    onAgregar(concierto);
  }

  const estiloBorde = {
    borderColor: enAgenda ? '#16a34a' : '#cbd5e1',
    backgroundColor: enAgenda ? '#f0fdf4' : '#ffffff'
  };

  return (
    <li
      ref={cardRef}
      className={enAgenda ? 'tarjeta tarjeta--activa' : 'tarjeta'}
      style={estiloBorde}
      data-concierto-id={concierto.id}
      data-escenario={concierto.escenario}
      aria-pressed={enAgenda}
    >
      <h3>{concierto.artista}</h3>
      <p>
        {concierto.genero} · {hora(concierto.inicio)}–{hora(concierto.fin)}
      </p>
      <button type="button" onClick={manejarClick}>
        {enAgenda ? 'En agenda' : 'Añadir'}
      </button>
    </li>
  );
}
