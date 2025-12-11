const { validateString, validateDate } = require("../utils/validators");

class TrainingManager {
  constructor() {
    this.trainings = [];
    this.employees = [];
  }

  addEmployee(name, department, position) {
    validateString(name, "nombre del empleado");

    const employee = {
      id: this.employees.length + 1,
      name,
      department: department || "No especificado",
      position: position || "No especificado"
    };

    this.employees.push(employee);
    return employee;
  }

  addTraining(title, date, responsible) {
    validateString(title, "título de la capacitación");
    validateString(responsible, "responsable de la capacitación");
    validateDate(date);

    const training = {
      id: this.trainings.length + 1,
      title,
      date,
      responsible
    };

    this.trainings.push(training);
    return training;
  }
}

module.exports = TrainingManager;