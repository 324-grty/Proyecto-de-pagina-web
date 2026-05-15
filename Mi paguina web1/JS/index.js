let totalFactura = 0;
let productosFactura = [];

function login() {

    const user = document.getElementById('user').value.trim();
    const pass = document.getElementById('pass').value.trim();

    if (user === '') {
        return alert('Ingrese el usuario');
    }

    if (pass === '') {
        return alert('Ingrese la contraseña');
    }

    if (user !== 'admin') {
        return alert('Usuario incorrecto');
    }

    if (pass !== '1234') {
        return alert('Contraseña incorrecta');
    }

    document.getElementById('loginScreen').classList.add('hidden');
}

function handleEnter(event) {

    if (event.key === 'Enter') {
        login();
    }
}

function togglePassword() {

    const passInput = document.getElementById('pass');

    passInput.type = passInput.type === 'password'
        ? 'text'
        : 'password';
}

function toggleTheme() {

    document.body.classList.toggle('dark');
}

function add(value) {

    document.getElementById('display').value += value;
}

function calculate() {

    try {

        document.getElementById('display').value =
            eval(document.getElementById('display').value);

    } catch (error) {

        alert('Operación inválida');
    }
}

function clearDisplay() {

    document.getElementById('display').value = '';
}

function agregarProducto() {

    const producto = document.getElementById('producto').value.trim();

    const cantidad = parseFloat(
        document.getElementById('cantidad').value
    );

    const precio = parseFloat(
        document.getElementById('precio').value
    );

    if (
        producto === '' ||
        isNaN(cantidad) ||
        isNaN(precio)
    ) {
        return alert('Complete todos los datos del producto');
    }

    const subtotal = cantidad * precio;

    totalFactura += subtotal;

    productosFactura.push({
        producto,
        cantidad,
        precio,
        subtotal
    });

    const index = productosFactura.length - 1;

    document.getElementById('tablaProductos').innerHTML += `
        <tr id="fila-${index}">
            <td>${producto}</td>
            <td>${cantidad}</td>
            <td>Q ${precio.toFixed(2)}</td>
            <td>Q ${subtotal.toFixed(2)}</td>
            <td>
                <button onclick="eliminarProducto(${index}, ${subtotal})">
                    🗑️
                </button>
            </td>
        </tr>
    `;

    document.getElementById('total').textContent =
        totalFactura.toFixed(2);

    document.getElementById('producto').value = '';
    document.getElementById('cantidad').value = '';
    document.getElementById('precio').value = '';
}

function eliminarProducto(index, subtotal) {

    const fila = document.getElementById(`fila-${index}`);

    if (fila) {
        fila.remove();
    }

    totalFactura -= subtotal;

    if (totalFactura < 0) {
        totalFactura = 0;
    }

    document.getElementById('total').textContent =
        totalFactura.toFixed(2);

    productosFactura[index] = null;
}

function guardarFactura() {

    const factura = {

        cliente:
            document.getElementById('cliente').value,

        nit:
            document.getElementById('nit').value,

        direccion:
            document.getElementById('direccion').value,

        productos:
            productosFactura,

        total:
            totalFactura
    };

    localStorage.setItem(
        'factura',
        JSON.stringify(factura)
    );

    alert('Factura guardada correctamente');
}

function guardarDatos() {

    const persona = {

        nombre:
            document.getElementById('nombre').value,

        apellido:
            document.getElementById('apellido').value,

        edad:
            document.getElementById('edad').value,

        correo:
            document.getElementById('correo').value,

        telefono:
            document.getElementById('telefono').value
    };

    localStorage.setItem(
        'persona',
        JSON.stringify(persona)
    );

    mostrarDatos();
}

function mostrarDatos() {

    const datos = JSON.parse(
        localStorage.getItem('persona')
    );

    if (datos) {

        document.getElementById('lista').innerHTML = `
            <div class="person">

                <h3>
                    ${datos.nombre}
                    ${datos.apellido}
                </h3>

                <p>Edad: ${datos.edad}</p>

                <p>Correo: ${datos.correo}</p>

                <p>Teléfono: ${datos.telefono}</p>

                <button onclick="eliminarDatos()">
                    Eliminar
                </button>

            </div>
        `;

    } else {

        document.getElementById('lista').innerHTML = '';
    }
}

function eliminarDatos() {

    localStorage.removeItem('persona');

    mostrarDatos();
}

function actualizarFechaHora() {

    const ahora = new Date();

    const fecha = ahora.toLocaleDateString(
        'es-GT',
        {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }
    );

    const hora = ahora.toLocaleTimeString(
        'es-GT',
        {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }
    );

    document.getElementById('fechaActual').textContent =
        fecha;

    document.getElementById('horaActual').textContent =
        hora;
}

actualizarFechaHora();

setInterval(actualizarFechaHora, 1000);

mostrarDatos();