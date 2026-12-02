const baseDatosPromos = [
    // ====================================================================================
    // 1. PAYWAY (3, 6 y 12 Cuotas) - Comafi, Credicoop, Ciudad, Patagonia, Provincia
    // Supervielle, ICBC, Industrial, Hipotecario, Citibank, Columbia, Nacion
    // ====================================================================================
    {
        plataforma: "payway",
        cuotas: 3,
        recargo_porcentaje: 3.64, 
        recargo_minimo: 0.00      
    },
    {
        plataforma: "payway",
        cuotas: 6,
        recargo_porcentaje: 7.01, 
        recargo_minimo: 0.00 
    },
    {
        plataforma: "payway",
        cuotas: 12,
        recargo_porcentaje: 13.29, 
        recargo_minimo: 0.00 
    },

    // ====================================================================================
    // 1. PAYWAY2 (3, 6 y 12 Cuotas) - BBVA, Santander, Naranja, Macro
    // ====================================================================================
    {
        plataforma: "payway2",
        cuotas: 3,
        recargo_porcentaje: 4.22, 
        recargo_minimo: 0.00      
    },
    {
        plataforma: "payway2",
        cuotas: 6,
        recargo_porcentaje: 8.10, 
        recargo_minimo: 0.00 
    },
    {
        plataforma: "payway2",
        cuotas: 12,
        recargo_porcentaje: 16.38, 
        recargo_minimo: 0.00 
    },
    
    // ==========================================
    // 2. GETNET (3 y 6 Cuotas) Todos los bancos
    // ==========================================
    {
        plataforma: "getnet",
        cuotas: 3,
        recargo_porcentaje: 4.85, 
        recargo_minimo: 0.00 
    },
    {
        plataforma: "getnet",
        cuotas: 6,
        recargo_porcentaje: 8.40, 
        recargo_minimo: 0.00 
    },

    {
        plataforma: "getnet",
        cuotas: 12,
        recargo_porcentaje: 14.95, 
        recargo_minimo: 0.00 
    },

    // ==========================================
    // 3. NAVE - GALICIA (3, 6, 9 y 12 Cuotas)
    // ==========================================
    {
        plataforma: "nave",
        cuotas: 3,
        recargo_porcentaje: 3.78, 
        recargo_minimo: 0.00 
    },
    {
        plataforma: "nave",
        cuotas: 6,
        recargo_porcentaje: 6.45, 
        recargo_minimo: 0.00 
    },
    {
        plataforma: "nave",
        cuotas: 9,
        recargo_porcentaje: 9.67, 
        recargo_minimo: 0.00 
    },
    {
        plataforma: "nave",
        cuotas: 12,
        recargo_porcentaje: 12.10, 
        recargo_minimo: 0.00 
    },
];

// ==========================================
// BASE DE DATOS DE NOVEDADES
// ==========================================
const baseDatosNovedades = [
    {
        fecha: "02/12/2026",
        titulo: "PAYWAY - ACUERDO AL 30% PARA DETERMINADOS BANCOS",
        descripcion: "Este mes se vuelve a dar de alta el ACUERDO al 30% para determinados bancos. Tener presente que este aplica solo para tarjetas de estos bancos: Comafi, Credicoop, Ciudad, Patagonia, Provincia, Supervielle, ICBC, Industrial, Hipotecario, Citibank, Columbia, Nacion",
    },

    {
        fecha: "02/12/2026",
        titulo: "Conclusion",
        descripcion: "PAYWAY: cobrar operaciones con tarjetas de los bancos detallados arriba en el ACUERDO. No procesar pagos de tarjetas correspondientes a los bancos de CONVENIO. GETNET: cobrar operaciones  con tarjetas de los bancos BBVA, Santander, Naranja y Macro. NAVE: cobrar operaciones con tarjetas del Galicia. ",
    },
    
];