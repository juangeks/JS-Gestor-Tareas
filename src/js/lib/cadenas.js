/**
 * Función la cual, pasada una cadena, devuelve dicha cadena
 * sustituyendo las tildes
 * 
 * @param {string} val cadena a la que se le quieren quitar las tildes
 */
export function sustituirTildes(val)
{
    let expr = /[áéíóú]/g;
    let cadena = val.toLowerCase();

    let array = expr.exec(cadena);

    if(array)
    {
        for(let til of array)
        {
            console.log(til);

            switch(til)
            {
                case 'á':
                    cadena = cadena.replaceAll(til, 'a');
                    break;
                case 'é':
                    cadena = cadena.replaceAll(til, 'e');
                    break;
                case 'í':
                    cadena = cadena.replaceAll(til, 'i');
                    break;
                case 'ó':
                    cadena = cadena.replaceAll(til, 'o');
                    break;
                case 'ú':
                    cadena = cadena.replaceAll(til, 'u');
                    break;
            }
        }
    }

    return cadena;
}