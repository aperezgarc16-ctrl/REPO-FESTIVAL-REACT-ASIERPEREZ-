# EVIDENCIAS - RA2

Variables y ambitos:
const fija la referencia con ambito de bloque (el contenido de un array u objeto puede cambiar, la variable no se reasigna). let tiene ambito de bloque y se puede reasignar. var tiene ambito de funcion y hoisting; se evita.

Tipos, null y undefined:
Se usan number, string, boolean, array y object. undefined indica falta de valor asignado; null indica ausencia intencional de valor.

Operadores, ternario, for e incrementos:
Operadores aritmeticos (-, +, /, %), logicos (&&, ||, ??), comparacion (===, <, >) y asignacion (+=).
Ternario: condicion ? exprTrue : exprFalse.
Bucle for con incremento: for (let i = 0; i < arr.length; i++) { ... }
Comentarios: // de linea y /* de bloque */ en src/utils/agenda.js.

Pruebas realizadas:
- 1 y 2 incompatibles (solapan); 1 y 3 compatibles (no solapan).
- Repetir ID 1 se rechaza.
- [1, 3, 4, 6, 7] suma 225 minutos.
- hora(1100) devuelve 18:20.
- Buscar BRUMA con indie da 1 y con rock da 0.
- Probados clic en Anadir/Quitar, cambio en inputs/select y envio con Consultar.
