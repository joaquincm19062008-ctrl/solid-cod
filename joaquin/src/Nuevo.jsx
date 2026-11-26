import {useState} from 'react'
function  Nuevo() {
    const [contador,setContador]=useState(0);
    const sumar=() =>
    {
        setContador(contador+1);
    }
    return(
        <div>
            <h1>Contador de joaquin cortez </h1>
            <h2>{contador}</h2>
            <button onClick={sumar}>
                click para aumentar
            </button>
        </div>
    )
}
export default Nuevo ;