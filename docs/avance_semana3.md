# Avance Semana 3 – Módulo Core del Sistema SICAP-SSO

## 1. Introducción

En este avance se implementa el módulo core de lógica de negocio del sistema SICAP-SSO, correspondiente al manejo interno de las capacitaciones de Seguridad y Salud Ocupacional dentro de la organización.

El objetivo es construir una base funcional sólida del proyecto, sin interfaz gráfica ni conexión a base de datos, pero aplicando buenas prácticas de ingeniería, validaciones y principios SOLID.

---

## 2. Funcionalidad desarrollada

El módulo core implementa la lógica fundamental para:

### ✓ Registro de empleados

- Crear un empleado con datos validados.
- Evitar valores inválidos (nulos, vacíos o negativos).
- Garantizar integridad básica: nombre, cargo y departamento obligatorios.

### ✓ Registro de capacitaciones

- Crear una capacitación con título, fecha y responsable.
- Validaciones de fecha y campos requeridos.
- Preparación para futura asignación de empleados.

Actualmente los datos se almacenan temporalmente en memoria, tal como exige esta fase del proyecto.

---

## 3. Arquitectura del módulo

El avance incluye tres componentes principales:

### 1. `/src/core/trainingManager.js`
Contiene la clase `TrainingManager`, responsable de:
- Crear empleados.
- Crear capacitaciones.
- Almacenar datos en memoria.
- Validar entradas antes de procesarlas.

### 2. `/src/utils/validators.js`
Incluye validaciones reutilizables para:
- Campos vacíos.
- Campos nulos.
- Fechas inválidas.
- Textos con formato incorrecto.

### 3. `/src/index.js`
Archivo principal de pruebas, el cual:
- Simula creación de empleados.
- Simula creación de capacitaciones.
- Muestra los datos en consola.

---

## 4. Conclusión

El módulo core cumple con los requisitos de la **Semana 3**, dejando lista la base lógica del sistema SICAP-SSO para conectar en siguientes avances con:

- Interfaces gráficas (Frontend)
- API Backend
- Base de datos