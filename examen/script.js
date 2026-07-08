
const miFigura = document.getElementById('figura');
const btnForma = document.getElementById('boton-cambiar-forma');
const btnColor = document.getElementById('boton-cambiar-color');


btnForma.addEventListener('click', function() {
    
    if (miFigura.classList.contains('forma-cuadrado')) {
        miFigura.classList.remove('forma-cuadrado');
        miFigura.classList.add('forma-circulo'); 
    } else {
        miFigura.classList.remove('forma-circulo');
        miFigura.classList.add('forma-cuadrado'); 
    }
});


btnColor.addEventListener('click', function() {
    if (miFigura.classList.contains('color-a')) {
        miFigura.classList.remove('color-a');
        miFigura.classList.add('color-b'); 
    } 
    else if (miFigura.classList.contains('color-b')) {
        miFigura.classList.remove('color-b');
        miFigura.classList.add('color-c'); 
    } 
    else if (miFigura.classList.contains('color-c')) {
        miFigura.classList.remove('color-c');
        miFigura.classList.add('color-a'); 
    }
});