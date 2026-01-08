 function mostrarCitas() {
        //Traer datos del localStorage
          let citas_local = JSON.parse(localStorage.getItem('citas_FP')) || [];
          const tablaRecuperada = document.getElementById('tablaCitas');
          tablaRecuperada.innerHTML = '';
          //Recorrer las citas y mostrarlas en la tabla
            citas_local.forEach(cita => {
                const fila = document.createElement('tr');
                fila.innerHTML = `
                    <td>${cita.citaId}</td>
                    <td>${cita.fechaCita}</td>
                    <td>${cita.nombre}</td>
                    <td>${cita.apellidos}</td>
                    <td>${cita.dni}</td>
                    <td>${cita.telefono}</td>
                    <td>${cita.fechaNacimiento}</td>
                    <td>${cita.observaciones}</td>
                    <td>
                    <button class="btn btn-info btn-sm" onclick="modificarCita(${cita.citaId})">Modificar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarCita(${cita.citaId})">Eliminar</button>
                    </td>
                    
                `;
                tablaRecuperada.appendChild(fila);
            });
       }
       document.addEventListener('DOMContentLoaded', function() {
        mostrarCitas();  
    });
        //funconción para modificar cita
        function modificarCita(citaId) {
            // Llevar los datos al formulario para modificarlos
            
            alert('Modificar cita con ID: ' + citaId);
        }

        //Función para eliminar cita
        function eliminarCita(citaId) {
            let citas = JSON.parse(localStorage.getItem('citas_FP')) || [];
            citas = citas.filter(cita => cita.citaId !== citaId);
            localStorage.setItem('citas_FP', JSON.stringify(citas));
            // Recargar la página para actualizar la tabla
            location.reload();
        }
        //Funcion para modificar cita
        function modificarCita(citaId) {
            document.getElementById('formModificar').style.display = 'block';
            let citas = JSON.parse(localStorage.getItem('citas_FP')) || [];
            const citaMod = citas.find(citaMod => citaMod.citaId === citaId);
            const tablaMod = document.getElementById('formModificar');
          tablaMod.innerHTML = '';
          //Mostrar datos en el formulario
          const filaMod = document.createElement('tr');
          filaMod.innerHTML = `
          <td>
          <label for="fechaCitaMod">Fecha y Hora Cita:</label>
          <input type="text" id="fechaCitaMod" value="${citaMod.fechaCita}">
          </td>
          <td>
          <label for="nombreMod">Nombre:</label>
          <input type="text" id="nombreMod" value="${citaMod.nombre}">
          </td>
          <td>
          <label for="apellidosMod">Apellidos:</label>
          <input type="text" id="apellidosMod" value="${citaMod.apellidos}">
          </td>
          <td>
          <label for="dniMod">DNI:</label>
          <input type="text" id="dniMod" value="${citaMod.dni}">
          </td>
          <td>
          <label for="telefonoMod">Teléfono:</label>
          <input type="text" id="telefonoMod" value="${citaMod.telefono}">
          </td>
          <td>
          <label for="fechaNacimientoMod">Fecha de Nacimiento:</label>
          <input type="text" id="fechaNacimientoMod" value="${citaMod.fechaNacimiento}">
          </td>
          <td>
          <label for="observacionesMod">Observaciones:</label>
          <input type="text" id="observacionesMod" value="${citaMod.observaciones}">
          </td>
          <td><button class="btn btn-info btn-sm" onclick="guardarCambios(${citaMod.citaId})">Guardar</button></td>
         `;  
         tablaMod.appendChild(filaMod); 
        }
        //Guardar los cambios realizados en la cita
        function guardarCambios(citaId) {
            let citas = JSON.parse(localStorage.getItem('citas_FP')) || [];
            const citaIndex = citas.findIndex(cita => cita.citaId === citaId);
            if (citaIndex !== -1) {
                citas[citaIndex].fechaCita = document.getElementById('fechaCitaMod').value;
                citas[citaIndex].nombre = document.getElementById('nombreMod').value;
                citas[citaIndex].apellidos = document.getElementById('apellidosMod').value;
                citas[citaIndex].dni = document.getElementById('dniMod').value;
                citas[citaIndex].telefono = document.getElementById('telefonoMod').value;
                citas[citaIndex].fechaNacimiento = document.getElementById('fechaNacimientoMod').value;
                citas[citaIndex].observaciones = document.getElementById('observacionesMod').value;
                localStorage.setItem('citas_FP', JSON.stringify(citas));
                location.reload();
            }   
        }
        
        
        
        

