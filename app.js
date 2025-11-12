// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {

    // --- Lógica del Carrusel ---
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    let currentSlide = 0;

    // Función para mostrar un slide específico
    function showSlide(n) {
        // Ocultar todos los slides
        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        // Asegurarse de que el índice sea cíclico
        if (n >= slides.length) {
            currentSlide = 0;
        }
        if (n < 0) {
            currentSlide = slides.length - 1;
        }

        // Mostrar el slide actual
        slides[currentSlide].classList.add("active");
    }

    // Función para el siguiente slide
    function nextSlide() {
        currentSlide++;
        showSlide(currentSlide);
    }

    // Función para el slide anterior
    function prevSlide() {
        currentSlide--;
        showSlide(currentSlide);
    }

    // Asignar eventos a los botones
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", prevSlide);
        nextBtn.addEventListener("click", nextSlide);
    }

    // Mostrar el primer slide al cargar la página
    showSlide(currentSlide);

    // Opcional: Autoplay (descomentar si se desea)
    // setInterval(nextSlide, 5000); // Cambia de slide cada 5 segundos

    
    // --- Lógica del Menú Hamburguesa (Móvil) ---
    const mobileMenuButton = document.getElementById("mobile-menu");
    const navMenu = document.getElementById("nav-menu");

    if (mobileMenuButton && navMenu) {
        mobileMenuButton.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            
            // Opcional: Cambiar el ícono de hamburguesa a "X" (accesibilidad)
            const icon = mobileMenuButton.querySelector("i");
            if (navMenu.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-times");
                mobileMenuButton.setAttribute("aria-label", "Cerrar menú");
            } else {
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
                mobileMenuButton.setAttribute("aria-label", "Abrir menú");
            }
        });
    }

    // --- Lógica para cerrar el menú móvil al hacer clic en un enlace ---
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("active")) {
                navMenu.classList.remove("active");
                // Resetear el ícono
                const icon = mobileMenuButton.querySelector("i");
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
                mobileMenuButton.setAttribute("aria-label", "Abrir menú");
            }
        });
    });

});