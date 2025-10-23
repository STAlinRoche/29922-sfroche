// -------------------- Utilidades --------------------
function setAttrs(elList, { required, disabled }) {
  elList.forEach(el => {
    if (!el) return;
    if (required !== undefined) el.required = !!required;
    if (disabled !== undefined) el.disabled = !!disabled;
  });
}

function getLoginFields() {
  return [
    document.getElementById('loginCorreo'),
    document.getElementById('loginPass'),
  ];
}

function getRegisterFields() {
  return [
    document.getElementById('regNombre'),
    document.getElementById('regApellido'),
    document.getElementById('regCorreo'),
    document.getElementById('regTelefono'),
    document.getElementById('regPass'),
    document.getElementById('regPass2'),
  ];
}

function activateTab(tabId) {
  // Visual
  document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
  const active = document.getElementById(tabId);
  if (active) active.classList.add('active');

  document.querySelectorAll('.tab-btn').forEach(b => b.classList.add('inactive'));
  const btn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
  if (btn) btn.classList.remove('inactive');

  // Reglas de validación del navegador
  const loginFields = getLoginFields();
  const regFields   = getRegisterFields();

  if (tabId === 'tab-login') {
    setAttrs(loginFields, { required: true,  disabled: false });
    setAttrs(regFields,   { required: false, disabled: true  }); // ¡Ignora el tab oculto!
  } else {
    setAttrs(loginFields, { required: false, disabled: true  });
    setAttrs(regFields,   { required: true,  disabled: false });
  }
}

// -------------------- Cambio de tabs --------------------
document.addEventListener('click', function (e) {
  if (!e.target.classList.contains('tab-btn')) return;
  const tabId = e.target.getAttribute('data-tab');
  activateTab(tabId);
});

// Estado inicial: asegurar que el tab login esté activo correctamente
document.addEventListener('DOMContentLoaded', () => {
  activateTab('tab-login');
});

// -------------------- Validación de LOGIN --------------------
document.getElementById("FormLoginAvanzado").addEventListener("submit", function (e) {
  e.preventDefault(); // controlamos el flujo

  // Solo validar campos de LOGIN
  const correo = document.getElementById("loginCorreo").value.trim();
  const pass   = document.getElementById("loginPass").value.trim();

  const expresionCorreo = /^[a-z][\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;

  // Validaciones básicas
  if (correo === "" || pass === "") {
    alert("⚠️ Complete todos los campos para iniciar sesión.");
    return;
  }
  if (!expresionCorreo.test(correo)) {
    alert("❌ Correo electrónico no válido.");
    return;
  }
  if (pass.length < 4) {
    alert("❌ La contraseña debe tener al menos 4 caracteres.");
    return;
  }

  // Todo OK: mostrar alerta y enviar/recargar
  alert("✅ Inicio de sesión exitoso.");

  // Envío real del formulario: recarga la página (o usa action si lo tienes configurado)
  this.submit();
});

// -------------------- Validación de REGISTRO --------------------
function registrarUsuario() {
  const nombre   = document.getElementById('regNombre').value.trim();
  const apellido = document.getElementById('regApellido').value.trim();
  const correo   = document.getElementById('regCorreo').value.trim();
  const telefono = document.getElementById('regTelefono').value.trim();
  const pass1    = document.getElementById('regPass').value;
  const pass2    = document.getElementById('regPass2').value;

  const expresionLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  const expresionCorreo = /^[a-z][\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;

  // Validaciones del registro
  if (!nombre || !apellido || !correo || !telefono || !pass1 || !pass2) {
    alert('⚠️ Complete todos los campos del registro.');
    return;
  }
  if (!expresionLetras.test(nombre)) {
    alert('❌ El nombre solo debe contener letras.');
    return;
  }
  if (!expresionLetras.test(apellido)) {
    alert('❌ El apellido solo debe contener letras.');
    return;
  }
  if (!expresionCorreo.test(correo)) {
    alert('❌ Correo electrónico no válido.');
    return;
  }
  if (telefono.length !== 10 || isNaN(telefono)) {
    alert('❌ El teléfono debe tener exactamente 10 dígitos numéricos.');
    return;
  }
  if (pass1.length < 4) {
    alert('❌ La contraseña debe tener al menos 4 caracteres.');
    return;
  }
  if (pass1 !== pass2) {
    alert('❌ Las contraseñas no coinciden.');
    return;
  }

  alert('✅ Registro exitoso.');
  document.getElementById("FormLoginAvanzado").reset();
  // Opcional: volver al tab login
  activateTab('tab-login');
}
