// =========================================
// 1. MODO OSCURO
// =========================================
const btnModo = document.getElementById("btn-modo");

if (btnModo) {
    btnModo.addEventListener("click", () => {
        document.body.classList.toggle("oscuro");
        btnModo.textContent = document.body.classList.contains("oscuro") ? "Modo claro" : "Modo oscuro";
    });
}

// =========================================
// 2. MOSTRAR / OCULTAR CONTENIDO (ciudad.html)
// =========================================
const btnVerMas = document.getElementById("btn-ver-mas");
const infoExtra = document.getElementById("info-extra");

if (btnVerMas && infoExtra) {
    btnVerMas.addEventListener("click", () => {
        infoExtra.classList.toggle("d-none");
        btnVerMas.textContent = infoExtra.classList.contains("d-none")
            ? "Ver más sobre nuestra historia"
            : "Ocultar información";
    });
}

// =========================================
// 3. CALCULADORA DE PRESUPUESTO (lugares.html)
// =========================================
const btnCalcular = document.getElementById("btn-calcular");
const resultadoPresupuesto = document.getElementById("resultado-presupuesto");

if (btnCalcular && resultadoPresupuesto) {
    btnCalcular.addEventListener("click", () => {
        const dias = Number(document.getElementById("input-dias").value);
        const personas = Number(document.getElementById("input-personas").value);
        const precioPorNoche = Number(document.getElementById("select-alojamiento").value);

        if (dias <= 0 || personas <= 0) {
            resultadoPresupuesto.textContent = "Ingresá al menos 1 noche y 1 persona.";
            resultadoPresupuesto.className = "alert alert-danger mt-3 mb-0";
            return;
        }

        const total = dias * personas * precioPorNoche;

        resultadoPresupuesto.textContent = "Presupuesto estimado: $" + total.toLocaleString("es-AR");
        resultadoPresupuesto.className = "alert alert-info mt-3 mb-0";
    });
}
// =========================================
// 4. TARJETAS GIRATORIAS AL HACER CLIC (lugares.html)
// =========================================
const tarjetasGiratorias = document.querySelectorAll(".tarjeta-giratoria");

tarjetasGiratorias.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
        tarjeta.classList.toggle("girada");
    });
});