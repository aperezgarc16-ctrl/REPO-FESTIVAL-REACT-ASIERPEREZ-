import {useState} from "react"
function ConciertoCard({ concierto, onSeleccionar }) {
  const handleClick = () => {
    onSeleccionar(concierto);
  };

  const[numeroClics, setNumeroClics] = useState(0);

  return (
    <article className="tarjeta">
      <h2>{concierto.artista}</h2>
      <p><strong>Género:</strong> {concierto.genero}</p>
      <p><strong>Horario:</strong> {concierto.horario}</p>
      <button type="button" onClick={handleClick}>
        Marcar interés
      </button>
      <button onClick={(ev)=>{

        console.log(ev)
        setNumeroClics(numeroClics+1)
      
      }} >Hacer click</button>
    </article>


  );
}

export default ConciertoCard;