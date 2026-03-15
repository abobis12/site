document.addEventListener('DOMContentLoaded', function() {
    console.log("Сайт УралВагонЗавода успешно загружен!");
    const contactForm = document.querySelector('.uvz-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nameInput = contactForm.querySelector('input[type="text"]');
            const messageInput = contactForm.querySelector('textarea');
            
            if (nameInput.value.trim() !== "") {
                alert("Спасибо, " + nameInput.value + "! Ваше сообщение успешно отправлено. Мы ответим вам в ближайшее время.");
                contactForm.reset(); 
            } else {
                alert("Пожалуйста, введите ваше имя.");
            }
        });
    }я
    const cards = document.querySelectorAll('.news-item, .stuff-item, .job-card');
    cards.forEach(card => {
        card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
        
        card.addEventListener('mouseenter', () => {
            card.style.transform = "translateY(-5px)";
            card.style.box-shadow = "0 10px 20px rgba(0,0,0,0.15)";
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = "translateY(0)";
            card.style.box-shadow = "none";
        });
    });
    const currentLocation = location.href;
    const menuItems = document.querySelectorAll('.main-nav a');
    
    menuItems.forEach(item => {
        if (item.href === currentLocation) {
            item.style.color = "#ff8c00"; 
            item.style.textDecoration = "underline";
        }
    });
});