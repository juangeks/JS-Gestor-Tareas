/**
 * Función para crear nodos HTML de manera
 * automática
 * 
 * @param {string} tipo
 * @param {string} texto
 * @param {string} id
 * @param {Array<Object>} props Arra de propiedades que se le pasa al nodo. Ej: [{className: "estilo", style: {top: x, left: y}}]
 * @returns node o null si no se ha podido crear el nodo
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

export function removeNodes(id)
{
    let node = document.getElementById(id);

    
}