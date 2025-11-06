// Array de mensajes
const messages = [
    'Hello World!',
    '¡Hola Mundo!',
    'Bonjour le Monde!',
    'Ciao Mondo!',
    'Hallo Welt!',
    'Olá Mundo!'
];

let currentIndex = 0;

// Obtener referencias a los elementos del DOM
const messageElement = document.getElementById('message');
const changeBtn = document.getElementById('changeBtn');

// Función para cambiar el mensaje
function changeMessage() {
    currentIndex = (currentIndex + 1) % messages.length;
    messageElement.textContent = messages[currentIndex];
    
    // Añadir efecto de animación
    messageElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        messageElement.style.transform = 'scale(1)';
    }, 200);
}

// Añadir event listener al botón
changeBtn.addEventListener('click', changeMessage);

// Mensaje de bienvenida en la consola
console.log('🎉 Proyecto Hello World cargado correctamente!');

