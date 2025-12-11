function validateString(value, fieldName) {
  if (!value || typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`El campo '${fieldName}' es obligatorio y debe ser un texto válido.`);
  }
}

function validateDate(dateString) {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    throw new Error("La fecha proporcionada no es válida.");
  }
}

module.exports = { validateString, validateDate };