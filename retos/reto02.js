import { prompts } from "../index.js";

export function reto02(){  

    const cantidad= 12
    let porcentaje= null  

    let stock= 50 
    const ventaDiaria = 8; 
    let totalVendido = 0 

    if(cantidad >=10){ 
        porcentaje=0.15
    }
    else if(cantidad<10 || cantidad>=5){ 
        porcentaje=0.10
    } 
    else if(cantidad>5){ 
        porcentaje=0
    } 

    const tipo= cantidad>=10? "Mayorista" : "al detal" 

    console.log(`cantidad: ${cantidad} | Descuento ${porcentaje} | Compra ${tipo}`) 

    for (let Dia = 0; Dia< 7; Dia++){ 

        if(stock< ventaDiaria){ 

            console.log(` 
                Dias ${Dia} stock insuficiente (${stock}). !Hay que reabastecer¡
                `) 

            break
        } 
        else{ 
            stock-= ventaDiaria   
            totalVendido+=ventaDiaria

            console.log(` 
                Día ${Dia}: se vendieron ${totalVendido}, quedan ${stock}
            `)
        }

    } 

    console.log(`
        Total Vendido: ${totalVendido}    
    `)


}