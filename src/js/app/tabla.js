/* Importaciones */
import { data as TAREAS } from '../data/datos';
import { createNode, createText, removeNodes } from '../lib/dom';

/* Variables globales */
var copTareas = [...TAREAS];

/* Elemento del dom */
const cuerpoTabla = document.getElementById('cuerpo-tabla');

function rellenarTabla()
{
    if(cuerpoTabla.hasChildNodes())
        removeNodes('cuerpo-tabla');

    for(let ta of copTareas)
    {
        let fila = createNode('tr', '', '', null);

        /* Elementos de fila */
        let id = createNode('td', '', '', null);

        let arrayNombre = ta.responsable.split(' ');
        let spanId = createNode('span', `${arrayNombre[0].charAt(0).toUpperCase()}${arrayNombre[arrayNombre.length-2].charAt(0).toUpperCase()} - ${ta.id}`, '', null)

        let tarea = createNode('td', ta.titulo, '', null);
        let responsable = createNode('td', ta.responsable, '', null);
        let email = createNode('td', ta.email, '', null);
        let limite = createNode('td', new Date(ta.fechaLimite).toLocaleDateString('es-ES', {dateStyle: 'short'}), '', null);
        let prioridad = createNode('td', '', '', null);
        let spanPrioridad = createNode('span', ta.prioridad, '', [{className: `prioridad prioridad-${ta.prioridad}`}])
        let horas = createNode('td', `${ta.horas.toFixed(2)} h`, '', null);

        id.appendChild(spanId);
        prioridad.appendChild(spanPrioridad);
        fila.appendChild(id);
        fila.appendChild(tarea);
        fila.appendChild(responsable);
        fila.appendChild(email);
        fila.appendChild(limite);
        fila.appendChild(prioridad);
        fila.appendChild(horas);

        cuerpoTabla.appendChild(fila);
    }
}

export default rellenarTabla;