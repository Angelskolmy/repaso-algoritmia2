
export function reto01(){ 

    const nombre= "Cuaderno argollado" 
    const precio= 8500 
    let stock= 12 
    const disponible= true; 

    const cantidad = 3; 
    let subtotal= precio * cantidad
    let iva= Math.round(subtotal*0.19) 
    let total= subtotal + iva 
    stock -= cantidad  


    let CajasCompletas= Math.floor(stock/5) 
    let RestoCajas= stock % 5

    const clienteFrecuente= true 

    let EnvioGratis=null 

    let Exprecion1=  "5" + 3
    let Exprecion2=  "5" * 3
    let Exprecion3=  "8500" === 8500

    console.log(` 
        
        glozario de variables

        variable nombre ${nombre} 
        typeof nombre ${typeof(nombre)} 
        
        variable precio ${precio} 
        typeof precio ${typeof(precio)} 

        var stock ${stock} 
        typeof stock ${typeof(stock)} 

        var disponible ${disponible} 
        typeof disponible ${typeof(disponible)} 

        var cantidad ${cantidad} 
        typeof cantidad ${typeof(cantidad)}
        
    `)   

    if(total >= 50000 || clienteFrecuente === true){ 

        EnvioGratis = true

    } 
    else{

        EnvioGratis = false
    }


    console.log(`  

        factura
        
        subtotal ${subtotal}
        iva ${iva} 
        total ${iva} 

        cajas de 5 libros 

        cajas completas ${CajasCompletas} 
        cuadernos Sueltos ${RestoCajas} 

        es cliente frecuente ${clienteFrecuente} 

        envio gratis : ${EnvioGratis} 

    `) 

    // predicion 1 "53"

    // predcion 2 "33333"

    // predicion 3 false 

    console.log(` 
        

        Resultado real Expresion1: ${Exprecion1} 

        Resultado real Expresion2: ${Exprecion2}

        Resultado real Expresion3: ${Exprecion3}



    `)

}

