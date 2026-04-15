const txtVendedor = document.getElementById('vendedor');
const txtMonto = document.getElementById('monto');
const txtComision = document.getElementById('comision');
const btnRegistrar = document.getElementById('registrar');
const tablaVendedores = document.getElementById('listaVendedores');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let acumuladoVentas = 0;
let acumuladoComisiones = 0;
let mayorVenta = 0;
let nombreMayor = '';
let menorVenta = Infinity;
let nombreMenor = '';

btnRegistrar.addEventListener('click', RegistrarVendedor);

function RegistrarVendedor() {
    const Vendedor = txtVendedor.value.trim();
    const Monto = parseFloat(txtMonto.value);
    const Porcentaje = parseFloat(txtComision.value);

    if (Vendedor === '' || isNaN(Monto) || isNaN(Porcentaje)) {
        mensaje.textContent = '⚠️ Por favor, complete todos los campos.';
        return;
    }

    if (Monto < 0 || Porcentaje < 0) {
        mensaje.textContent = '⚠️ Los valores no pueden ser negativos';
        return;
    }

    mensaje.textContent = '';

    let ComisionCalculada = Monto * (Porcentaje / 100);
    let TotalRecibido = ComisionCalculada;

    contador++;
    acumuladoVentas += Monto;
    acumuladoComisiones += ComisionCalculada;

    if (Monto > mayorVenta) {
        mayorVenta = Monto;
        nombreMayor = Vendedor;
    }

    if (Monto < menorVenta) {
        menorVenta = Monto;
        nombreMenor = Vendedor;
    }

    document.getElementById('totalVentas').textContent = acumuladoVentas.toFixed(2);
    document.getElementById('totalComisiones').textContent = acumuladoComisiones.toFixed(2);
    document.getElementById('vendedorMayor').textContent = `${nombreMayor} (${mayorVenta.toFixed(2)})`;
    document.getElementById('vendedorMenor').textContent = `${nombreMenor} (${menorVenta.toFixed(2)})`;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${contador}</td>
        <td>${Vendedor}</td>
        <td>${Monto.toFixed(2)}</td>
        <td>${ComisionCalculada.toFixed(2)}</td>
        <td>${TotalRecibido.toFixed(2)}</td>
    `;
    tablaVendedores.appendChild(fila);

    LimpiarCampos();
}

function LimpiarCampos() {
    txtVendedor.value = '';
    txtMonto.value = '';
    txtComision.value = '';
    txtVendedor.focus();
}