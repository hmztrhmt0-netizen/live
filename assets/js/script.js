document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section"); // تأكد أن السكاشن لديك في <section id="...">
    const navLinks = document.querySelectorAll(".nav-link-live");

    function activateLinkOnScroll() {
        let currentSectionId = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", activateLinkOnScroll);
});


document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".card-live");

    cards.forEach(card => {
        card.addEventListener("click", function () {

            cards.forEach(c => c.classList.remove("card-bg"));

            this.classList.add("card-bg");
        });
    });
});


$(function () {

    $('.slider-live').slick({
        dots: true,
        arrows: true,
        slidesToShow: 4,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });

    function videoToggle() {
        const video = $('.level-video').get(0);

        if (video.paused) {
            video.play();
            $('.video-control-play').removeClass('active');
            $('.video-control-pause').addClass('active');
        } else {
            video.pause();
            $('.video-control-play').addClass('active');
            $('.video-control-pause').removeClass('active');
        }
    }

    $('.video-control-play, .video-control-pause').click(function () {
        videoToggle();
    });

});




