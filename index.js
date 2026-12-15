import PromptSync from "prompt-sync" 
export const prompts = PromptSync()  

import {
    reto01
}from "./retos/reto01.js"  

import {
    reto02
}from "./retos/reto02.js"   

import {
    report03
}from "./retos/reto03.js"  


while(true){  

    console.log(`
        
        opciones de reto    
        
        -1 reto01.js
        
        -2 reto02.js 

        -3 reto03.js 

        -4 reto04.js 

        -5 reto05.js 

        -6 reto06.js 

        -7 reto07.js 

        -0 salir 
    
    `)

    let VarBUclador 
    while(true){ 

        VarBUclador= Number(prompts("ingrese un numero de opcion deseado ")) 

        if(VarBUclador <0 || !Number.isInteger(VarBUclador) || VarBUclador > 7){ 
            console.log("opcion ingresad invalida") 
            continue
        } 

        break

    } 


    if(VarBUclador == 1){ 
        reto01()
        continue
    } 

    else if(VarBUclador == 2){ 
        reto02()
        continue
    } 

    else if(VarBUclador == 3){ 
        report03()
        continue
    }

    else if(VarBUclador == 4){ 

        continue
    } 

    else if(VarBUclador == 5){ 

        continue
    } 

    else if(VarBUclador == 6){ 

        continue
    } 

    else if(VarBUclador == 7){ 

        continue
    }

    else if(VarBUclador == 0){ 

        console.log("salio del programa") 
        break
    }



}