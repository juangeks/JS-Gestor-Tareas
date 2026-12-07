/**
 * Función que devuelve la fecha o la hora actual
 * 
 * @param {string} tipo 'fecha' => devuelve la fecha en formato completo | 'hora' => devuelve la hora, minutos y segundos exactos
 * 
 * @returns {string | false} devuelve una cadena con lo pedido a fecha de hoy, false en caso contrario
 */
export function hoy(tipo="fecha")
{
    let hoy = new Date();
    let resul = false;

    if(typeof tipo === 'string')
    {
        switch(tipo.toLowerCase())
        {
            case "fecha":
                resul = hoy.toLocaleDateString("es-ES", {dateStyle: 'full'});
                resul = resul.replace(resul.charAt(0), resul.charAt(0).toUpperCase())
                break;
            case "hora":
                resul = hoy.toLocaleTimeString("es-ES", {hour: '2-digit', minute: '2-digit', second: '2-digit'});
                break;
            default:
                resul = false;
        }
    }

    return resul;
}

/**
 * 
 * @param {string} fecha 
 */
export function calcularEdad(fecha)
{
    let arrayFecha = fecha.split('-');
    let nacimiento = new Date(arrayFecha[0], arrayFecha[1]-1, arrayFecha[2]);
    let hoy = new Date();

    /* Calculo la edad en bruto */
    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if(hoy.getMonth() < nacimiento.getMonth())
        edad--;

    if(hoy.getDay() < nacimiento.getDay())
        edad--;

    return edad;
}


export function contarDias(fecha1, fecha2)
{
    
}

function obtenerDate(fecha)
{
    let resul = new Date();

    if(/[\-]/g.test(fecha))
    {   
        let arrayFecha = fecha.split('-');
        resul = new Date(arrayFecha[0], arrayFecha[1]-1, arrayFecha[2]);
    }

    return resul;
}