document.addEventListener("DOMContentLoaded", function() {
    const botonNo = document.querySelector('.botonNo');
    const botonSi = document.querySelector('.botonSi');
    const mensaje = document.querySelector('.mensaje');
    const enlaceCarta = document.getElementById('descargar');
    const pregunta = document.querySelector('.pregunta');

    botonNo.addEventListener('click', function(event) {
        event.preventDefault();
        moverBotonNo();
    });

    botonNo.addEventListener('mouseover', function() {
        moverBotonNo();
    });

    function moverBotonNo() {
        const maxX = window.innerWidth - botonNo.offsetWidth;
        const maxY = window.innerHeight - botonNo.offsetHeight;

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        botonNo.style.position = 'absolute';
        botonNo.style.left = `${randomX}px`;
        botonNo.style.top = `${randomY}px`;
    }

    botonSi.addEventListener('click', function() {
        mensaje.textContent = "¡Sabía que dirías que sí! 💘";
        botonNo.style.display = 'none';
        botonSi.style.display = 'none';
        pregunta.textContent = "";
        enlaceCarta.style.display = 'inline-block';
    });
});