
//Variables y selectores
const formulario = document.querySelector("#agregar-gasto")
const agregarList = document.querySelector("#gastos ul.list-group")
const DOMpresupuesto = document.querySelector('#total')
const DOMrestante = document.querySelector("#restante")


//Eventos
cargaEventos()
function cargaEventos() {
    document.addEventListener('DOMContentLoaded', preguntarPresupuesto)
     
    formulario.addEventListener('submit', agregarGasto)
    
}

//clases
class Presupuesto{
    constructor(presupuesto){
        this.presupuesto = Number(presupuesto)
        this.restante = Number(presupuesto)
        this.gastos = []
    }

    nuevoGasto(gasto) {
        this.gastos = [...this.gastos, gasto]
        console.log(this.gastos)
        this.calcularRestante()
    }

    calcularRestante(){
        const gastado = this.gastos.reduce((total, gasto) => total + gasto.cantidad, 0)
        this.restante = this.presupuesto - gastado
    }

    eliminarGasto(id) {
      this.gastos =  this.gastos.filter(gasto => gasto.id !== id)
        this.calcularRestante()
    }
}

class UI{

Cantidad(cantidad){
      const { presupuesto, restante } = cantidad

      DOMpresupuesto.textContent = presupuesto
      DOMrestante.textContent = restante
    }

    imprimirAlerta(mensaje, tipo){
        const divMensaje = document.createElement("div")
        divMensaje.classList.add('text-center', 'alert')
      

        if(tipo === "error") {
            divMensaje.classList.add('alert-danger')
        } else {
            divMensaje.classList.add('alert-success')
        }
        divMensaje.textContent = mensaje

        document.querySelector('.primario').insertBefore(divMensaje, formulario)

        setTimeout(() => {
            divMensaje.remove()
            formulario.reset()
        }, 2500)
    }
mostrarGasto(gastos){
           
        this.limpiarHTML()

        gastos.forEach(gasto => {
            const { nombre, cantidad, id } = gasto
            const nuevoGasto = document.createElement('li')
            nuevoGasto.className = 'list-group-item d-flex justify-content-between align-items-center'

               
       
            // nuevoGasto.setAttribute
            nuevoGasto.dataset.id = id

            //Agregar el HTML del gasto
            nuevoGasto.innerHTML = `${nombre}<span class="badge badge-primary badge-pill">${cantidad}</span>`

            //crear boton para borrar gasto
            const btnBorrar = document.createElement("button")
           
            btnBorrar.classList.add('btn', 'btn-danger', 'borrar-gasto')
            btnBorrar.innerHTML = 'Borrar &times'

            nuevoGasto.appendChild(btnBorrar)

             btnBorrar.onclick = () => {
                eliminarGasto(id)
            }

            // Agregar al HTML
            agregarList.appendChild(nuevoGasto)
         
        });
    }
    limpiarHTML() {
        while(agregarList.firstChild) {
            agregarList.removeChild(agregarList.firstChild)
        }
    }

    actualizarRestante(restante){
        DOMrestante.textContent = restante
    }

    comprobarPresupuesto(presupuestoObj) {
        const { presupuesto, restante } = presupuestoObj
        const restanteDiv = document.querySelector('.restante') 
        if ((presupuesto / 4) > restante)  {
            restanteDiv.classList.remove('alert-success')
            restanteDiv.classList.add('alert-danger')
        } else if((presupuesto / 2) > restante) {
            restanteDiv.classList.remove('alert-success')
            restanteDiv.classList.add('alert-warning')
        } else {
            restanteDiv.classList.remove('alert-danger', 'alert-warning')
            restanteDiv.classList.add("alert-success")
        }


        if(restante <= 0) {
            this.imprimirAlerta("Ya no tienes presupuesto", "error")
            formulario.querySelector('button[type="submit"]').disabled  = true
        }
    }
}

let presupuesto;


const ui = new UI()

//funciones
function preguntarPresupuesto() {
    const presupuestoUsuario = Number(prompt("Cula es tu presupuesto?"))
    console.log(presupuestoUsuario)

    if(presupuestoUsuario === " " || presupuestoUsuario === null || presupuestoUsuario <= 0 || isNaN(presupuestoUsuario) ){
        window.location.reload()
        alert(`${presupuestoUsuario} no es admitido, coloque una cantidad valida`)
    }

    presupuesto = new Presupuesto(presupuestoUsuario)
    ui.Cantidad(presupuesto)
}

//Añade Gasto
function agregarGasto(e){
    e.preventDefault()

    const nombre = document.querySelector('#gasto').value
    const cantidad = document.querySelector('#cantidad').value

    if(cantidad === "" || nombre === "") {
        ui.imprimirAlerta("Ambos campos son obligatorios", "error")
        return
    } else if(cantidad < 0 || isNaN(cantidad)) {
        ui.imprimirAlerta("Esta cantidad no esta permitida", "error")
        return
    }

    const gasto = {
        nombre: nombre,
        cantidad: Number(cantidad),
        id: Date.now()
    }

    
  

    presupuesto.nuevoGasto(gasto)

    const { gastos, restante } = presupuesto
    console.log(gastos)
   
   
    ui.mostrarGasto(gastos)
    ui.actualizarRestante(restante)
    ui.comprobarPresupuesto(presupuesto)
    ui.imprimirAlerta("Gasto agregado Correctamente!")
    setGastosLocalStorade(gasto)
    formulario.reset()
    
}

function eliminarGasto(id){
    //elimnar del objeto
    presupuesto.eliminarGasto(id)

    const { gastos, restante } = presupuesto
    //eliminar gasto HTML
    ui.mostrarGasto(gastos)
    ui.actualizarRestante(restante)
    ui.comprobarPresupuesto(presupuesto)

}
