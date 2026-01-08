
         //Validar los datos introducidos
         function mostrarAlerta(mensaje) {
            alert(mensaje);
        }
        function validarDatos() {
            const fechaCita = document.getElementById("fechaCita").value;
            const nombre = document.getElementById("nombre").value.trim();
            const apellidos = document.getElementById("apellidos").value.trim();
            const dni = document.getElementById("dni").value.trim();
            const telefono = document.getElementById("telefono").value.trim();
            const fechaNacimiento = document.getElementById("fechaNacimiento").value;
            // Validar que los datos tengan el formato correcto
            const dniPattern = /^[0-9]{8}[A-Za-z]$/;
            const soloLetras = /^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]+$/;

            if (!fechaCita) {
            mostrarAlerta("Selecciona la fecha y hora de la cita.");
            return false;
            }
           if (!soloLetras.test(nombre) || !soloLetras.test(apellidos)) {
           mostrarAlerta("El nombre y los apellidos solo pueden contener letras.");
           return false;
            }
           if (!dniPattern.test(dni)) {
           mostrarAlerta("El DNI debe tener 8 números seguidos de una letra (por ejemplo: 12345678A).");
           return false;
           }
           if (isNaN(telefono) || telefono.length !== 9) {
           mostrarAlerta("El teléfono debe contener exactamente 9 números.");
           return false;
         }

          const hoy = new Date();
          const nacimiento = new Date(fechaNacimiento);
           if (nacimiento >= hoy ) {
            mostrarAlerta("La fecha de nacimiento no puede ser futura.");
            return false;
            }
              return true;
        }
        document.getElementById('formCita').addEventListener('submit', function(event) {
         event.preventDefault();
            if (!validarDatos()) {
                return;
            }
        // Crear un objeto con los datos de la cita
        const citavalidada = {
            citaId: Date.now(),
            fechaCita: document.getElementById('fechaCita').value,
            nombre: document.getElementById('nombre').value,
            apellidos: document.getElementById('apellidos').value,
            dni: document.getElementById('dni').value,
            telefono: document.getElementById('telefono').value,
            fechaNacimiento: document.getElementById('fechaNacimiento').value,
            observaciones: document.getElementById('observaciones').value
        }
        // Obtener las citas existentes del localStorage
        let citas = JSON.parse(localStorage.getItem('citas_FP')) || [];
        // Añadir la nueva cita al array
        citas.push(citavalidada);
        // Guardar el array actualizado en localStorage
        localStorage.setItem('citas_FP', JSON.stringify(citas));
        //Mostar mensaje de confirmación
        alert('Cita guardada correctamente');
        //Limpiar el formulario
        document.getElementById('formCita').reset();


});
 
      