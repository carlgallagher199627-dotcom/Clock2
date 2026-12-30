function updateClock () {
    const now = new Date();
    const time = now.toLocaleTimeString();
    const date = now.toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'});

        document.getElementById('time') .textContent = time;
        document.getElementById('date') .textContent = date;
    }
    updateClock();
    setInterval(updateClock,1000)
    const canvas = document.getElementById("fireCanvas");
    const ctx = canvas.getContext("2d")

    let partclse = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const clock = document.querySelector(".clock-container");

    function createFire() {
        const rect = clock.getBoundingClientRect();

        for(let i = 0; i <8; i++) {
            partclse.push({
                x: rect.left + Math.random() * rect.width,
                y: rect.bottom - 5,
                 vx: (Math.random() - 0.5) * 2,
                 vy: -(Math.random() * 4 + 2),
                size: Math.random() * 15 + 8,
                life: 1,
                hue: Math.random() *35 
            });
        }
    }
    function animateFire() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        createFire();

        particles.forEach((p)=>  {
            p.x += p.vx + Math.sin(p.life * 10) * 0.8;
            p.y += p.vy;
            p.size *= 0.97;
            p.life -= 0.018;

            const gradient = ctx.createRadialGradient(p.x, p.y, 0,
                p.x, p.y, p.size
            );

            gradient.addcolorstop(0, "rgba(255, 255, 190, 0.95)");
            gradient.addcolorstop(0.25, 'hsla(${35 + p.hue}, 100%, 60%, 0.9)');
            gradient.addcolorstop(0.65,'hsla(${15 + p.hue}, 100%, 50%, 0.5)');
            gradient.addcolorstop(1, "rgba(180,0,0,0)");

            ctx.fillstyle = gradient;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            
        });
        partclse = partclse.filter(p => p.life > 0 && p.size > 1);
        requestAnimationFrame(animateFire);
    }
    animateFire();