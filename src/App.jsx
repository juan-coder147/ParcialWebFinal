import { useState } from "react";
import { SeleccionarMonitoria } from "./Components/SeleccionarMonitoria/SeleccionarMonitoria";
import { RegistroAsistencia } from "./Components/RegistroAsistencia/RegistroAsistencia";

function App() {
  const [monitoriaElegida, setMonitoriaElegida] = useState(null);

  return (
    <div style={{ maxWidth: "860px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Asistencia - Monitorías de Programación</h1>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
        <SeleccionarMonitoria
          monitoriaActual={monitoriaElegida}
          onSeleccionarMonitoria={setMonitoriaElegida}
        />
        <RegistroAsistencia
          monitoriaSeleccionada={monitoriaElegida}
          onLimpiarSeleccion={() => setMonitoriaElegida(null)}
        />
      </div>
    </div>
  );
}

export default App;
