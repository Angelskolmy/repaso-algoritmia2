import { prompts } from "../index.js"; 

export function calcularSubtotal(precio, cantidad){ 

    let Operacion= precio * cantidad

    return Operacion
} 

export function obtenerPorcentajeDescuento(cantidad){ 

    let porcentaje= null

    if(cantidad>=10){  
        porcentaje=15
        return porcentaje
    } 
    else if(cantidad>=5){ 
        porcentaje= 10
        return porcentaje
    } 
    else{ 
        porcentaje=0 
        return porcentaje
    } 



}  

export function validarCantidad(){ 

    let varDecision= null 

    let cantidad

    while(true){ 
        cantidad= Number(prompts("ingrese la cantidad deseada")) 

        if(cantidad<=0 || !Number.isInteger(cantidad)){ 
            console.log("cantidad ingresada invalida, solo numeros enteros mayores a 0") 
            continue
        } 

        break
    }  

    varDecision= true

    return { 
        varDecision, 
        cantidad
    }

}

export function calcularTotal(precio, cantidad){ 

    let subtotal= calcularSubtotal(precio, cantidad)   
    let porcenaje= obtenerPorcentajeDescuento(cantidad)
    let descuento= Math.round(subtotal*porcenaje/100) 
    let Base= subtotal - descuento 

    let result=Base + Math.round(Base*0.19)
    return result
} 


export function formatearPesos(relsultado){ 

    return `${relsultado.toLocaleString("es-CO")} $` 

}


export function venderSeguro(precio){ 

    try{ 

        let validar= validarCantidad()   
        let estado= null 
        let Calculo
        if(validar.varDecision === true ){ 

            estado= "Venta OK:"
            Calculo= formatearPesos( calcularTotal(precio, validar.cantidad) )   

            let resultado= { 
                Estadoventa: estado, 
                Monto: Calculo,
            }

            console.table(resultado)
        } 
        else{ 
            throw new Error(`Venta invalida cantidad ingresada no cumple con estandares numericos`)
            return
        }

    } catch(Error){ 
        console.log("venta imposible, venta rechazada")
    }


} 


export function report03(){ 

    let varbucle1 

    while(true){ 

        varbucle1= Number(prompts("ingrese cantidad de ventas a simular")) 

        if(varbucle1<=0 || !Number.isInteger(varbucle1)){ 
            console.log("opcion ingresada invalida") 
            continue
        } 

        break

    } 

    for(let Vr= 0; Vr<varbucle1 ; Vr++ ){ 

        let precio 

        while(true){ 

            precio= Number(prompts("ingrese presio de seguro")) 

            if(precio<=0 || !Number.isInteger(precio)){ 
                console.log("error de ingreso, numero negativo 0 o de tipo incorrecto") 
                continue
            } 

            break
        } 

        venderSeguro(precio)

    }


}
