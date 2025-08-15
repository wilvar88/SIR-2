// data.js — versión limpia

/* ===== HOTSPOTS (puedes editar/añadir los tuyos) ===== */
window.HOTSPOTS = [
  { x: 30.1, y: 23.4, n: 1,  title: "Código:",         text: "Código alfanumérico de 5 caracteres con el que se identificara la agencia."},
  { x: 30.1, y: 29.4, n: 2,  title: "Nombre:",         text: "Nombre de la agencia a registrar. "},
  { x: 30.1, y: 34.4, n: 3,  title: "Descripción:",    text: "Describir brevemente la agencia que se esta registrando." },
  { x: 30.1, y: 38.9, n: 4,  title: "Empresa:",        text: "Lista desplegable donde se selecciona la empresa a la cual pertenece la empresa (Si la empresa es una op. De recaudo, en el formulario se despliega una serie de campos adicionales)." },
  { x: 30.1, y: 43.8, n: 5,  title: "Estado:",         text: "Se selecciona de la lista desplegable el estado con que iniciara le agencia (Disponible, ocupado, fuera de servicio)." },
  { x: 18.5, y: 48.1, n: 6, title: "Crear Agencia",   text: "Confirma la creación de la agencia" },
  { x: 25.5, y: 48.1, n: 7, title: "Cancelar",        text: "Cancela el formulario" },

];

/* ===== BOTONES flotantes =====
   IMPORTANTE: El último objeto NO lleva coma al final.
*/
window.BUTTONS = [
  { x: 88, y: 89, label: "Manual", href: "manuales/MANUAL SIR AGENCIAS.pdf", target: "blank", variant: "ghost" },
  { x: 27.2, y: 38.9, label: "V",  href: "https://wilvar88.github.io/SIR-3/", target: "self", size: "w100h10", variant: "ghost" }   // ← usará esa medida exacta
 
];
