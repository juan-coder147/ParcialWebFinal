import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

export function SeleccionarMonitoria({ monitoriaActual, onSeleccionarMonitoria }) {
  const [monitorias, setMonitorias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerMonitorias = async () => {
      try {
        const snapshot = await getDocs(collection(db, "Materias"));
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setMonitorias(lista);
      } catch (error) {
        console.error("Error consultando Materias:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerMonitorias();
  }, []);

  if (cargando) return <p>Cargando asignaturas...</p>;

  return (
    <div style={{ flex: 1 }}>
      <h2>Seleccionar monitoría</h2>
      {monitorias.length === 0 ? (
        <p>No hay asignaturas en la colección Materias.</p>
      ) : (
        monitorias.map((item) => {
          const seleccionada = monitoriaActual?.id === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onSeleccionarMonitoria(item)}
              style={{
                border: seleccionada ? "2px solid #16a34a" : "1px solid #cbd5e1",
                backgroundColor: seleccionada ? "#f0fdf4" : "#fff",
                padding: "12px",
                marginBottom: "10px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              <h3 style={{ margin: "0 0 4px 0" }}>{item.asignatura}</h3>
              <p style={{ margin: "2px 0" }}>
                <strong>Monitor:</strong> {item.monitor}
              </p>
              <p style={{ margin: "2px 0" }}>
                <strong>Salón:</strong> {item.salon ?? item.salo}
              </p>
            </div>
          );
        })
      )}
    </div>
  );
}