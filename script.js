document.addEventListener('DOMContentLoaded', function() {

    // --- 44th Birthday Milestone Display ---
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        countdownElement.innerHTML = '44 Wonderful Years &bull; Forever Our Guiding Light';
    }

    // --- Initialize AOS (Animate on Scroll) ---
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
        });
    }

    // --- Initialize LightGallery ---
    const galleryElement = document.getElementById('lightgallery');
    if (galleryElement && typeof lightGallery !== 'undefined') {
        lightGallery(galleryElement, {
            speed: 500,
            download: false
        });
    }

    // --- Hall of Fame Scroller ---
    const scroller = document.getElementById('hall-of-fame-scroller');
    const scrollLeftBtn = document.getElementById('scroll-left-btn');
    const scrollRightBtn = document.getElementById('scroll-right-btn');
    if (scroller && scrollLeftBtn && scrollRightBtn) {
        const card = scroller.querySelector('.snap-center');
        if (card) {
            const gap = parseInt(getComputedStyle(card.parentElement).gap, 10) || 24;
            const getStepWidth = () => card.offsetWidth + gap;

            scrollRightBtn.addEventListener('click', () => {
                scroller.scrollBy({ left: getStepWidth(), behavior: 'smooth' });
            });
            scrollLeftBtn.addEventListener('click', () => {
                scroller.scrollBy({ left: -getStepWidth(), behavior: 'smooth' });
            });
        }
    }

    // --- Warm Golden & Marigold Petal Animation ---
    const canvas = document.getElementById('sakura-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let petals = [];
        const numPetals = 40;
        const warmColors = ['#F4A261', '#E9C46A', '#E76F51', '#F6BD60', '#F28482'];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function Petal() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height * 2 - canvas.height;
            this.w = 18 + Math.random() * 14;
            this.h = 14 + Math.random() * 10;
            this.opacity = 0.28 + Math.random() * 0.35;
            this.color = warmColors[Math.floor(Math.random() * warmColors.length)];
            this.xSpeed = 1.0 + Math.random() * 1.5;
            this.ySpeed = 0.8 + Math.random() * 1.0;
        }

        Petal.prototype.draw = function() {
            if (this.y > canvas.height || this.x > canvas.width) {
                this.x = -this.w;
                this.y = Math.random() * canvas.height * 2 - canvas.height;
                this.xSpeed = 1.0 + Math.random() * 1.5;
                this.ySpeed = 0.8 + Math.random() * 1.0;
            }
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.bezierCurveTo(
                this.x + this.w / 2, this.y - this.h / 2,
                this.x + this.w, this.y,
                this.x + this.w / 2, this.y + this.h / 2
            );
            ctx.bezierCurveTo(
                this.x, this.y + this.h,
                this.x - this.w / 2, this.y,
                this.x, this.y
            );
            ctx.closePath();
            ctx.fillStyle = this.color;
            ctx.fill();
        };

        Petal.prototype.update = function() {
            this.x += this.xSpeed;
            this.y += this.ySpeed;
            this.draw();
        };

        function createPetals() {
            petals = [];
            for (let i = 0; i < numPetals; i++) {
                petals.push(new Petal());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => petal.update());
            requestAnimationFrame(animate);
        }

        createPetals();
        animate();
    }
});
