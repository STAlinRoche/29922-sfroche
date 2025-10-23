// ====== FORMULARIO DE ENVÍO ======
window.onload = function () {
    const propietario = document.getElementById('propietario');
    const tercero = document.getElementById('tercero');
    const enviarBtn = document.getElementById('enviarBtn');
    const contenedorConfidencial = document.getElementById('formConfidencialContainer');

    // "Entrega al Propietario"
    if (propietario) {
        propietario.addEventListener('change', function () {
            if (this.checked) {
                enviarBtn.disabled = false;
                tercero.checked = false;
                contenedorConfidencial.innerHTML = '';
            } else {
                enviarBtn.disabled = true;
            }
        });
    }

    // "Entrega a un Tercero"
    if (tercero) {
        tercero.addEventListener('change', function () {
            if (this.checked) {
                propietario.checked = false;
                enviarBtn.disabled = true;

                // Crear dinámicamente el formulario confidencial
                contenedorConfidencial.innerHTML = `
                    <h2>Información Confidencial</h2>
                    <form id="formConfidencial">
                        <label for="codigoPostal">Código Postal:</label>
                        <input type="text" id="codigoPostal" name="codigoPostal" required><br><br>

                        <label for="referencia">Referencia de Dirección:</label><br>
                        <textarea id="referencia" name="referencia" rows="4" cols="40" placeholder="Escriba una referencia..."></textarea><br><br>

                        <button type="button" id="guardarBtn">Guardar</button>
                    </form>
                `;
            } else {
                contenedorConfidencial.innerHTML = '';
            }
        });
    }
};
