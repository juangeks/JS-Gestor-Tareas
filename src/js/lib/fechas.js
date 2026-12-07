export function horaActual()
{
    let hoy = new Date();

    return new Date().toLocaleDateString("es-ES", {hour: '2-digit', minute: '2-digit', second: '2-digit'})
}