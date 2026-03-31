// ============================================================================
// IMPORTACIONES DE MÓDULOS (ES6)
// ============================================================================
// Importamos las funciones necesarias desde el CDN de Google Firebase.
// 'initializeApp' conecta la app, 'getDatabase' obtiene la referencia a la BD.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// ============================================================================
// CONFIGURACIÓN DE FIREBASE (CREDENCIALES)
// ============================================================================
// Objeto de configuración con las claves únicas del proyecto.
// NOTA: databaseURL es crucial para saber a dónde enviar los datos.
const firebaseConfig = {
  apiKey: "AIzaSyA1ig4arzWShCNabEyTCL5SFNYr5UYg-h4",
  authDomain: "sistemasweb-fcae0.firebaseapp.com",
  databaseURL: "https://sistemasweb-fcae0-default-rtdb.firebaseio.com", 
  projectId: "sistemasweb-fcae0",
  storageBucket: "sistemasweb-fcae0.firebasestorage.app",
  messagingSenderId: "106928660862",
  appId: "1:106928660862:web:88561306d73c912907532f"
};

// Inicialización de la instancia de Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const commentsRef = ref(db, 'comentarios'); // Referencia a la colección 'comentarios'

// ============================================================================
// LÓGICA PRINCIPAL (DOM CONTENT LOADED)
// ============================================================================
// Esperamos a que todo el HTML esté cargado antes de manipular elementos.
document.addEventListener('DOMContentLoaded', () => {

    // ------------------------------------------------------------------------
    // A. SISTEMA DE AUDIO (MUTE/UNMUTE)
    // ------------------------------------------------------------------------
    const audio = document.getElementById('bg-music');
    const checkbox = document.getElementById('checkboxInput');

    // Verificamos existencia (Guard Clause) para evitar errores en páginas sin audio
    if (audio && checkbox) {
        audio.volume = 0.4; // Volumen inicial al 40%

        // Intento de Autoplay:
        // Los navegadores bloquean el audio automático si no hay interacción previa.
        // Usamos .catch() para capturar el error y manejarlo elegantemente.
        audio.play().catch(error => {
            console.log("Autoplay bloqueado, esperando clic.");
            checkbox.checked = true; // Marcamos el UI como muteado
            audio.muted = true;
        });

        // Listener del botón Toggle
        checkbox.addEventListener('change', function() {
            if(this.checked) {
                audio.muted = true; // Mute activado
            } else {
                audio.muted = false; // Sonido activado
                if (audio.paused) audio.play(); // Reanudar si estaba pausado
            }
        });
    }

    // ------------------------------------------------------------------------
    // B. LÓGICA DEL SLIDER (CARRUSEL DE INFORMACIÓN)
    // ------------------------------------------------------------------------
    const slider = document.querySelector('.slider');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    if (slider && nextBtn && prevBtn) {
        // Botón Siguiente: Mueve el primer elemento al final del nodo (append)
        nextBtn.addEventListener('click', () => {
            const items = document.querySelectorAll('.item');
            slider.appendChild(items[0]);
        });

        // Botón Anterior: Mueve el último elemento al principio del nodo (prepend)
        prevBtn.addEventListener('click', () => {
            const items = document.querySelectorAll('.item');
            slider.prepend(items[items.length - 1]);
        });
    }

    // ------------------------------------------------------------------------
    // C. INTERACTIVIDAD DE VIDEOS (PLAY/PAUSE)
    // ------------------------------------------------------------------------
    const cards = document.querySelectorAll('.card');
    if (cards.length > 0) {
        cards.forEach(card => {
            const video = card.querySelector('video');
            // Evento Click en la tarjeta completa
            card.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    card.classList.add('is-playing'); // Clase CSS para ocultar overlay
                } else {
                    video.pause();
                    card.classList.remove('is-playing');
                }
            });
        });
    }

    // ------------------------------------------------------------------------
    // D. MOTOR DE BÚSQUEDA (FILTRADO DE DATOS)
    // ------------------------------------------------------------------------
    const searchInput = document.getElementById('searchInput');
    const dataCards = document.querySelectorAll('.data-card');

    if(searchInput) {
        // Evento 'keyup': Se dispara cada vez que el usuario suelta una tecla
        searchInput.addEventListener('keyup', (e) => {
            // Normalización: Convertimos todo a minúsculas para búsqueda insensible a mayúsculas
            const term = e.target.value.toLowerCase().trim();
            
            dataCards.forEach(card => {
                // Leemos el atributo personalizado 'data-keywords' del HTML
                const keywords = card.getAttribute('data-keywords').toLowerCase();
                
                // Algoritmo de filtrado simple
                if(keywords.includes(term)) {
                    card.style.display = 'block'; // Mostrar coincidencia
                } else {
                    card.style.display = 'none'; // Ocultar
                }
            });
        });
    }

    // ------------------------------------------------------------------------
    // E. GESTIÓN DE COMENTARIOS (FIREBASE REALTIME DATABASE)
    // ------------------------------------------------------------------------
    const commentInput = document.getElementById('commentInput');
    const usernameInput = document.getElementById('usernameInput');
    const addCommentBtn = document.getElementById('addCommentBtn');
    const commentsList = document.getElementById('commentsList');

    if (addCommentBtn) {
        // 1. ESCRITURA (WRITE): Enviar datos a la nube
        addCommentBtn.addEventListener('click', () => {
            const text = commentInput.value.trim();
            const name = usernameInput.value.trim() || "Astronauta Anónimo";

            if (text === "") {
                alert("Escribe un mensaje primero.");
                return;
            }

            // 'push' crea una nueva entrada con ID único en Firebase
            push(commentsRef, {
                usuario: name,
                mensaje: text,
                fecha: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString()
            });

            commentInput.value = ""; // Reset del campo
        });

        // 2. LECTURA (READ): Escuchar cambios en tiempo real
        // 'onValue' es un Observer. Se ejecuta automáticamente cuando la BD cambia.
        onValue(commentsRef, (snapshot) => {
            commentsList.innerHTML = ""; // Limpiamos la lista visual para evitar duplicados
            const data = snapshot.val(); // Obtenemos el objeto JSON crudo

            if (data) {
                const messages = Object.values(data); // Convertimos Objeto a Array
                // Invertimos el array para mostrar los mensajes más recientes arriba
                messages.reverse().forEach(msg => {
                    renderComment(msg);
                });
            }
        });
    }

    // Función Auxiliar: Generación de HTML dinámico
    function renderComment(comment) {
        const div = document.createElement('div');
        div.classList.add('single-comment');
        // Template Literal para inyectar variables de forma limpia
        div.innerHTML = `
            <div class="comment-header">
                <span class="user-name">${comment.usuario}</span>
                <span class="comment-date">${comment.fecha}</span>
            </div>
            <p class="comment-text">${comment.mensaje}</p>
        `;
        commentsList.appendChild(div);
    }

});