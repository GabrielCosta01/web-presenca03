import './App.css'
import MapURV from './components/MapURV'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Mapa Interativo – UniRV (Bloco 1)</h1>
        <p>
          Dados cartográficos por <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>. Biblioteca: Leaflet/React-Leaflet.
        </p>
      </header>
      <main className="app-main">
        <MapURV />
      </main>
    </div>
  )
}

export default App
