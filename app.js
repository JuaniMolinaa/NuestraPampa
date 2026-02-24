const calcular = () => {

    const inputMonto = document.querySelector("#monto");
    const montoLimpio = inputMonto.value.replace(/\./g, ''); 
    let monto = parseFloat(montoLimpio);

    const tasaContenedor = document.getElementById('tipoPrestamoContainer');
    let tasaMensualPorcentaje = parseFloat(tasaContenedor?.dataset.tasaActiva || 7); 
    
    const formatter = new Intl.NumberFormat('es-AR', {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });

    const resultadosDiv = document.querySelector("#tablaResultados");

    if (isNaN(monto) || inputMonto.value.trim() === '' || monto === 0) {
        resultadosDiv.innerHTML = '<p>Ingrese un monto válido para calcular las cuotas.</p>';
        return;
    }

    inputMonto.value = formatter.format(monto);
    
    let htmlTabla = `
        <table>
            <thead>
                <tr>
                    <th>CUOTAS</th>
                    <th>MONTO POR CUOTA</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let cuotas = 6; cuotas <= 24; cuotas++) {
        let interesTotal = (cuotas * tasaMensualPorcentaje) / 100;
        let montoFinal = monto * (1 + interesTotal); 
        let montoPorCuota = Math.ceil(montoFinal / cuotas);

        htmlTabla += `
            <tr>
                <td>${cuotas} cuotas</td>
                <td class="monto-final">$ ${formatter.format(montoPorCuota)}</td>
            </tr>
        `;
    }

    htmlTabla += `</tbody></table>`;
    resultadosDiv.innerHTML = htmlTabla;
}