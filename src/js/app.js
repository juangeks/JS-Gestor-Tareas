/* === IMPORTACIONES === */
import { hoy } from "./lib/fechas";
import { createText, removeNodes } from "./lib/dom";
import rellenarTabla from './app/tabla';

/* === ELEMENTOS DEL DOM === */
const fecha = document.getElementById('fecha');
const hora = document.getElementById('hora');

/* MAIN */

iniciarCabecera();
rellenarTabla();

/* FIN MAIN */

/* === FUNCIONES === */
function iniciarCabecera()
{
    fecha.appendChild(createText(hoy('fecha')));

    setInterval(() => {
    if(hora.hasChildNodes())
        removeNodes('hora');
    
    hora.appendChild(createText(hoy('hora')));
    }, 1000);
}