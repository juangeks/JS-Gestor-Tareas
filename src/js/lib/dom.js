/**
 * Función para crear nodos HTML de manera
 * automática
 * 
 * @param {string} tipo
 * @param {string} texto
 * @param {string} id
 * @param {Array<Object>} props Arra de propiedades que se le pasa al nodo. Ej: [{className: "estilo", style: {top: x, left: y}}]
 * @returns {HTMLElement | null} node o null si no se ha podido crear el nodo
 */
export function createNode(tipo, texto, id, props) 
{
    let elemento = null;

    if (tipo || (typeof tipo === "string")) 
        elemento = document.createElement(tipo);
    else
        return null;
    
    if((texto!="") && (typeof texto === "string"))
    {
        let elementoText = document.createTextNode(texto);
        elemento.appendChild(elementoText);
    }

    if(id!="")
    {
        elemento.id = id;
    }

    if(props)
    {
        for(let elem of props.values())
        {
            for(let obj in elem)
            {
              if(obj==="style")
              {
                for(let propEstilo in elem[obj])
                {
                  elemento.style[propEstilo] = elem[obj][propEstilo];
                }
              }
              else
                elemento[obj] = elem[obj];
            }
        }
    }

    return elemento;
}

/**
 * Función que crea un nodo de texto con el contenido
 * indicado por parámetro
 * 
 * @param {string} texto 
 * @returns 
 */
export function createText(texto)
{
    return document.createTextNode(texto);
}

/**
 * Función que borra todos los nodos hijos de un elemento
 * con el id indicado
 * 
 * @param {string} id identificador del elemento
 * @returns {boolean} devuelve true si se han borrado los hijos, false en caso contrario
 */
export function removeNodes(id="noId")
{
    let existe = true;
    let node = null;

    /* Compruebo que id no sea cadena vacía o nulo */
    if(!id)
        existe = false;
    else
        node = document.getElementById(id);

    /* Compruebo que el nodo se ha encontrado */
    if(!node)
        existe = false;
    
    /* Si el nodo existe se eliminan los hijos */
    if(existe)
        node.replaceChildren();

    return existe; // Devuelvo el valor booleano
}