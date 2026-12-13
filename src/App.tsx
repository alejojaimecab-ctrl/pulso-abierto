import { Link, Route, Routes } from 'react-router-dom';
import { PaginaConsulta } from './pages/PaginaConsulta';
import { PaginaDetalle } from './pages/PaginaDetalle';
import { PaginaNoEncontrada } from './pages/PaginaNoEncontrada';

export default function App() {
  return (
    <>
      <header>
        <h1>
          <Link to="/">Pulso Abierto</Link>
        </h1>
        <p>Precios de Bitcoin, Ethereum y Solana en dólares estadounidenses.</p>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<PaginaConsulta />} />
          <Route path="/criptomonedas/:id" element={<PaginaDetalle />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>

      <footer>
        <p>
          Fuente de los datos: <a href="https://www.coingecko.com/">CoinGecko</a>
        </p>
      </footer>
    </>
  );
}
