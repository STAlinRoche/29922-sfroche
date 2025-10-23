// ===== VALIDACIÓN según el ENUNCIADO =====
function validar() {
  const correo   = document.getElementById('correo').value.trim();
  const fecha    = document.getElementById('fecha').value.trim();
  const telefono = document.getElementById('telefono').value.trim();

  const expresion = /^[a-z][\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;

  if (!expresion.test(correo)) {
    alert('❌ Correo electrónico no válido.');
    return false;
  }

  // Validar que la fecha no sea futura
  const fechaIngresada = new Date(fecha);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0); // eliminar horas para comparar solo fechas
  if (fechaIngresada > hoy) {
    alert('❌ La fecha de nacimiento no puede ser una fecha futura.');
    return false;
  }

  if (fecha === '') {
    alert('❌ La fecha de nacimiento es obligatoria.');
    return false;
  }

  if (telefono.length !== 10 || isNaN(telefono)) {
    alert('❌ El teléfono debe tener exactamente 10 dígitos numéricos.');
    return false;
  }

  return true;
}

// ===== EVENTO del botón =====
function enviarContacto(btn) {
  const form = document.getElementById('FormContacto');

  // Validar campos (nativos + personalizados)
  if (!form.checkValidity() || !validar()) {
    form.reportValidity(); // muestra los mensajes nativos
    return;
  }

  // Si todo está correcto
  btn.disabled = true;
  btn.value = 'Enviando datos ........';

  // Envío real del formulario según el enunciado
  btn.form.submit();
  //mensaje de confirmación
  alert('✅ ¡Formulario enviado con éxito!');
}
