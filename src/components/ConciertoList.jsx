import ConciertoCard from './ConciertoCard';

export default function ConciertoList({ items, idsEnAgenda, onAgregar, onInspeccionarDOM }) {
  if (items.length === 0) {
    return (
      <section aria-live="polite">
        <h2>Cartel (0)</h2>
        <p>No hay conciertos que coincidan con el filtro.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Cartel ({items.length})</h2>
      <ul className="lista-conciertos">
        {items.map((concierto) => (
          <ConciertoCard
            key={concierto.id}
            concierto={concierto}
            enAgenda={idsEnAgenda.has(concierto.id)}
            onAgregar={onAgregar}
            onInspeccionarDOM={onInspeccionarDOM}
          />
        ))}
      </ul>
    </section>
  );
}
