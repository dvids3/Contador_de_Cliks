let numeroDeClicks = 0

document.querySelector(".boton1").addEventListener("click", empezar);

function empezar(){
    document.querySelector(".caja").innerHTML=`
    <button class = "boton2"> Contar</button> 
    <button class = "boton3"> Reiniciar</button>
    <div class = "numeroDeClicks"> ${numeroDeClicks} </div>`
    document.querySelector(".boton2").addEventListener("click", subirClicks);
    document.querySelector(".boton3").addEventListener("click", reiniciarClicks);
}

function subirClicks(){
    numeroDeClicks += 1
    dibujarCliks()
}
    
function reiniciarClicks(){
    numeroDeClicks = 0
    dibujarCliks()
}

function dibujarCliks(){
    document.querySelector(".numeroDeClicks").innerHTML= numeroDeClicks 
}
