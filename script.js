// Uruchom skrypty dopiero po załadowaniu całej struktury DOM
document.addEventListener("DOMContentLoaded", function() {

    // === 1. OBSŁUGA MENU MOBILNEGO (HAMBURGER) ===
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Zmiana ikony hamburgera na "X"
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            hamburger.setAttribute('aria-label', 'Zamknij menu');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            hamburger.setAttribute('aria-label', 'Otwórz menu');
        }
    });
    
    // Zamykanie menu po kliknięciu linku (na mobilce)
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
                hamburger.setAttribute('aria-label', 'Otwórz menu');
            }
        });
    });

    // === 2. OBSŁUGA ZAKŁADEK (TABS) W SEKCJI OFERTA ===
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Pobierz ID panelu z atrybutu data-tab
            const targetPanelId = button.getAttribute('data-tab');
            const targetPanel = document.getElementById(targetPanelId);

            // Usuń klasę 'active' ze wszystkich przycisków i paneli
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));

            // Dodaj klasę 'active' do klikniętego przycisku i docelowego panelu
            button.classList.add('active');
            targetPanel.classList.add('active');
        });
    });

    // === 3. PROSTY SLIDER OPINII ===
    const sliderTrack = document.querySelector('.slider-track');
    const slides = Array.from(sliderTrack.children);
    const nextButton = document.querySelector('.slider-btn.next');
    const prevButton = document.querySelector('.slider-btn.prev');
    let currentIndex = 0;

    function updateSliderPosition() {
        sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    if (nextButton && prevButton) {
        nextButton.addEventListener('click', () => {
            currentIndex++;
            if (currentIndex > slides.length - 1) {
                currentIndex = 0; // Pętla na początek
            }
            updateSliderPosition();
        });

        prevButton.addEventListener('click', () => {
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = slides.length - 1; // Pętla na koniec
            }
            updateSliderPosition();
        });
    }

    // === 4. PRZYCISK "SCROLL-TO-TOP" ===
    const scrollToTopButton = document.getElementById('scrollToTopButton');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopButton.classList.add('visible');
        } else {
            scrollToTopButton.classList.remove('visible');
        }
    });

    // === 5. ANIMACJE "FADE-IN" PRZY PRZEWIJANIU (INTERSECTION OBSERVER) ===
    // To jest bardziej wydajne niż nasłuchiwanie na 'scroll'
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null, // viewport
        threshold: 0.1, // 10% elementu musi być widoczne
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Przestań obserwować po animacji
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // === 6. PROSTA WALIDACJA FORMULARZA KONTAKTOWEGO ===
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Zatrzymaj domyślną wysyłkę

        // Prosta symulacja wysyłki
        // W prawdziwym projekcie tutaj byłby kod AJAX (fetch) do wysłania danych na serwer
        
        formStatus.textContent = "Wysyłanie...";
        formStatus.className = "";

        setTimeout(() => {
            // Symulacja sukcesu
            formStatus.textContent = "Dziękuję! Skontaktuję się z Tobą wkrótce.";
            formStatus.classList.add('form-success');
            contactForm.reset(); // Wyczyść formularz
            
            // Można też zasymulować błąd:
            // formStatus.textContent = "Wystąpił błąd. Spróbuj ponownie.";
            // formStatus.classList.add('form-error');

        }, 1500); // Udajemy, że wysyłka trwa 1.5 sekundy
    });

    // === 7. AKTUALNY ROK W STOPCE ===
    document.getElementById('current-year').textContent = new Date().getFullYear();

});