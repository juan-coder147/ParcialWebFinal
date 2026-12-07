import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

export function RegistroAsistencia({ monitoriaSeleccionada, onLimpiarSeleccion }) {
  const [estudiante, setEstudiante] = useState("");
  const [semestre, setSemestre] = useState("");
  const [guardando, setGuardando] = useState(false);

  if (!monitoriaSeleccionada) {
    return (
      <div
        style={{
          flex: 1,
          padding: "16px",
          border: "1px dashed #94a3b8",
          borderRadius: "8px",
        }}
      >
        <h2>Registro de asistencia</h2>
        <p>Selecciona una asignatura para registrar tu asistencia.</p>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!estudiante.trim() || !semestre.trim()) return;

    setGuardando(true);
    try {
      await addDoc(collection(db, "asistencia"), {
        asignatura: monitoriaSeleccionada.asignatura,
        monitor: monitoriaSeleccionada.monitor,
        estudiante: estudiante.trim(),
        semestre: semestre.trim(),
        fechaRegistro: new Date().toISOString(),
      });

      alert("¡Asistencia guardada en Firestore!");
      setEstudiante("");
      setSemestre("");
      if (onLimpiarSeleccion) onLimpiarSeleccion();
    } catch (error) {
      console.error("Error guardando asistencia:", error);
      alert("Error al guardar. Revisa la consola.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        flex: 1,
        padding: "16px",
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
      }}
    >
      <h2>Registro de asistencia</h2>
      <p>
        <strong>Asignatura:</strong> {monitoriaSeleccionada.asignatura}
      </p>
      <p>
        <strong>Monitor:</strong> {monitoriaSeleccionada.monitor}
      </p>

      <div style={{ marginBottom: "12px" }}>
        <label style={{ display: "block", marginBottom: "4px" }}>
          Nombre completo del estudiante:
        </label>
        <input
          type="text"
          required
          value={estudiante}
          onChange={(e) => setEstudiante(e.target.value)}
          style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
        />
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label style={{ display: "block", marginBottom: "4px" }}>Semestre:</label>
        <input
          type="text"
          required
          value={semestre}
          onChange={(e) => setSemestre(e.target.value)}
          style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
        />
      </div>

      <button
        type="submit"
        disabled={guardando}
        style={{
          padding: "10px 16px",
          backgroundColor: "#16a34a",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {guardando ? "Guardando..." : "Registrar asistencia"}
      </button>
    </form>
  );
}