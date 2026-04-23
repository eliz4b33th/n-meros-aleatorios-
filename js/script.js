function generar(){
    return Math.floor(Math.random()* 50)
}

function disparadorUsuario(){
    let numeroUsuario = generar()
    let numeroPc = generar()
    document.getElementById("marcadorUsuario").innerHTML = numeroUsuario
    document.getElementById("marcadorPc").innerHTML = numeroPc

    if(numeroUsuario > numeroPc){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es mayor que ${numeroPc}`
    } else if(numeroPc > numeroUsuario){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es menor que ${numeroPc}`
    } else {
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es igual que  ${numeroPc}`
    }

    }
 
function disparadorPc(){
    let numeroUsuario= generar(disparadorUsuario())
    let numeroPc = generar()
    document.getElementById("marcadorUsuario").innerHTML = numeroUsuario
    document.getElementById("marcadorPc").innerHTML = numeroPc

    if(numeroUsuario > numeroPc){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es mayor que ${numeroPc}`
    } else if(numeroPc > numeroUsuario){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es menor que ${numeroPc}`
    } else {
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es igual que  ${numeroPc}`
    }

}