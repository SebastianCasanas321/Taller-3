// Medidor de tiempo con complejidad
function medirTiempo(nombreFuncion, complejidad, func, ...args) {
  const inicio = performance.now();
  const resultado = func(...args);
  const fin = performance.now();
  console.log(`Función: ${nombreFuncion}`);
  console.log(`Complejidad temporal: ${complejidad}`);
  console.log(`Tiempo de ejecución: ${(fin - inicio).toFixed(2)} ms\n`);
  return resultado;
}

// Verificar beneficios especiales (O(n))
function verificarBeneficios(estudiantes, beneficiarios) {
  return estudiantes.map(est => ({
    nombre: est,
    tieneBeneficio: beneficiarios.has(est)
  }));
}

//Calcular combinaciones con fórmula (O(1))
function calcularCombinaciones(estudiantes) {
  const n = estudiantes.length;
  return (n * (n - 1)) / 2;
}

//Generar todos los pares posibles (O(n²))
function generarPares(estudiantes) {
  const pares = [];
  for (let i = 0; i < estudiantes.length; i++) {
    for (let j = i + 1; j < estudiantes.length; j++) {
      pares.push([estudiantes[i], estudiantes[j]]);
    }
  }
  return pares;
}

// Generar lista de estudiantes (O(n))
function generarLista(tamaño) {
  const lista = [];
  for (let i = 0; i < tamaño; i++) {
    lista.push(`Estudiante_${i}`);
  }
  return lista;
}

//Simulación completa
function ejecutarSimulacion(tamañoLista) {
  console.log(`\n📋 Simulación con ${tamañoLista} estudiantes`);

  const estudiantes = medirTiempo(
    "generarLista",
    "O(n)",
    generarLista,
    tamañoLista
  );

  const beneficiarios = new Set(["Estudiante_0", "Estudiante_5", "Estudiante_10"]);

  const verificados = medirTiempo(
    "verificarBeneficios",
    "O(n)",
    verificarBeneficios,
    estudiantes,
    beneficiarios
  );
  console.log(`Beneficiarios detectados: ${verificados.filter(e => e.tieneBeneficio).length}`);

  const combinaciones = medirTiempo(
    "calcularCombinaciones",
    "O(1)",
    calcularCombinaciones,
    estudiantes
  );
  console.log(`Combinaciones posibles (fórmula): ${combinaciones}`);

  const pares = medirTiempo(
    "generarPares",
    "O(n²)",
    generarPares,
    estudiantes
  );
  console.log(` Pares generados explícitamente: ${pares.length}`);
}

// Ejecutar con distintos tamaños
[10, 100, 1000].forEach(ejecutarSimulacion);