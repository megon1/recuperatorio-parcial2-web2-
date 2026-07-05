import ClubesSection from './components/ClubesSection';
import EventosSection from './components/EventosSection';

function App() {
  return (
    <div className="app">
      <header className="cabecera">
        <h1>Secretaría de Deportes y Turismo</h1>
        <p>Gestión de Clubes/Polideportivos y Eventos Deportivos del departamento</p>
      </header>

      <main className="contenido-principal">
        <ClubesSection />
        <hr className="separador" />
        <EventosSection />
      </main>
    </div>
  );
}

export default App;
