import { useState } from 'react';
import './App.css';

function App() {
  const [contador, setContador] = useState(0);

  return (
    <div className="contenedor">
      <h1>Visitas a la tienda 👗</h1>
      <h2>{contador}</h2>
      <button className="btn-visita" onClick={() => setContador(contador + 1)}>
        + Visita
      </button>
      <button className="btn-resetear" onClick={() => setContador(0)}>
        Resetear
      </button>
    </div>
  );
}

export default App;