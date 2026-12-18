# EVIDENCIAS - RA3

document y arbol DOM:
document es el punto de entrada del DOM del navegador; React monta el arbol dentro de #root mediante createRoot.

useRef, ref.current y event.currentTarget:
cardRef (useRef(null)) apunta al <li> de ConciertoCard. En el clic, ref.current coincide con event.currentTarget (true).

textContent vs innerHTML:
textContent devuelve solo el texto plano de la tarjeta (sin etiquetas). innerHTML devuelve el marcado HTML interno (<h3>, <p>, <button>).

Lectura del marcado vs introduccion declarativa con JSX:
Leer el marcado (textContent/innerHTML/Elements) es consultar el resultado materializado. Introducirlo con JSX es describir el estado esperado y dejar que React concilie el DOM.

Listas, keys, renderizado condicional y atributos dinamicos:
ConciertoList recorre con map y key={concierto.id}. Mostrar u ocultar el panel DOM usa mostrarDetalleDOM && .... className, style, data-concierto-id, data-escenario y aria-pressed cambian segun idsEnAgenda.

Depuracion y React Developer Tools:
Pausado manejarClick en Sources (Event Listener Breakpoints / linea en ConciertoCard.jsx) y revisado props/estado en Components frente al HTML en Elements.

React vs DOM imperativo vs jQuery:
Con DOM imperativo o jQuery se buscan nodos y se mutan manualmente; con React se actualiza el estado y el reconciliador ajusta el DOM de forma declarativa.

Pruebas:
- 8 tarjetas iniciales en el cartel.
- Filtro sin coincidencias muestra "No hay conciertos que coincidan con el filtro." (0).
- Anadir un concierto cambia className a tarjeta--activa, style, data-concierto-id/data-escenario y aria-pressed en Elements.
- Alternar "Mostrar/Ocultar inspeccion DOM" anade o retira el nodo del arbol.
