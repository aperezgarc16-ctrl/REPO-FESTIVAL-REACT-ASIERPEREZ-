import { useState } from 'react';
import { conciertos } from './data/conciertos';
import { filtrar, agregar, quitar, hora, minutosTotales } from './utils/agenda';
import ConciertoList from './components/ConciertoList';
import './App.css';

export default function App() {
  const [texto, setTexto] = useState('');
  const [genero, setGenero] = useState('todos');
  const [consulta, setConsulta] = useState({ texto: '', genero: 'todos' });
  const [agenda, setAgenda] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [mostrarDetalleDOM, setMostrarDetalleDOM] = useState(false);
  const [inspeccionDOM, setInspeccionDOM] = useState(null);

  const generos = [...new Set(conciertos.map((c) => c.genero))];
  const cartel = filtrar(conciertos, consulta.texto, consulta.genero);
  const idsEnAgenda = new Set(agenda.map((c) => c.id));

  function seleccionar(concierto) {
    const resultado = agregar(agenda, concierto);
    setAgenda(resultado.agenda);
    setMensaje(resultado.mensaje);
  }

  function manejarInspeccionDOM(info) {
    setInspeccionDOM(info);
    console.log('[RA3 DOM]', {
      documentTitle: document.title,
      rootChildren: document.getElementById('root')?.childElementCount,
      currentTargetTag: info.currentTargetTag,
      refMatch: info.refMatch,
      textContent: info.textContent
    });
  }

  return (
    <main className="contenedor">
      <h1>Festival React</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setConsulta({ texto, genero });
        }}
      >
        <label htmlFor="artista">Artista</label>
        <input
          id="artista"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <label htmlFor="genero">Género</label>
        <select
          id="genero"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
        >
          <option value="todos">Todos</option>
          {generos.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <button type="submit">Consultar</button>
        <button
          type="button"
          onClick={() => setMostrarDetalleDOM((prev) => !prev)}
        >
          {mostrarDetalleDOM ? 'Ocultar inspección DOM' : 'Mostrar inspección DOM'}
        </button>
      </form>

      <ConciertoList
        items={cartel}
        idsEnAgenda={idsEnAgenda}
        onAgregar={seleccionar}
        onInspeccionarDOM={manejarInspeccionDOM}
      />

      <section>
        <h2>Mi agenda · {minutosTotales(agenda)} min</h2>
        <p role="status">{mensaje}</p>
        <ul>
          {agenda.map((c) => (
            <li key={c.id}>
              {c.artista} ({hora(c.inicio)}–{hora(c.fin)}){' '}
              <button
                type="button"
                onClick={() => setAgenda((actual) => quitar(actual, c.id))}
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      </section>

      {mostrarDetalleDOM && inspeccionDOM && (
        <section className="panel-dom">
          <h2>Inspección DOM (último clic)</h2>
          <p>
            <strong>Elemento:</strong> {inspeccionDOM.currentTargetTag} ·{' '}
            <strong>ref.current === event.currentTarget:</strong>{' '}
            {String(inspeccionDOM.refMatch)}
          </p>
          <p>
            <strong>textContent:</strong> {inspeccionDOM.textContent}
          </p>
          <pre>{inspeccionDOM.innerHTML}</pre>
        </section>
      )}
    </main>
  );
}
