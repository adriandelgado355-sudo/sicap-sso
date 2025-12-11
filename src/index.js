const TrainingManager = require("./core/trainingManager");

const manager = new TrainingManager();

try {
  console.log("=== Prueba: Registro de Empleado ===");
  const emp = manager.addEmployee("Juan Pérez", "Mantenimiento", "Técnico");
  console.log(emp);

  console.log("\n=== Prueba: Registro de Capacitación ===");
  const tr = manager.addTraining("Uso de EPP", "2025-02-10", "Ing. Seguridad");
  console.log(tr);

} catch (error) {
  console.error("Error:", error.message);
}