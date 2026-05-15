// Fan counter
const counterEl = document.getElementById('counter');
const fanBtn = document.getElementById('fanBtn');
let count = parseInt(localStorage.getItem('jelmerFans') || '1');
counterEl.textContent = count;

fanBtn.addEventListener('click', () => {
  count++;
  localStorage.setItem('jelmerFans', count);
  counterEl.textContent = count;
  fanBtn.textContent = 'Welkom in de fanclub! 🎉';
  fanBtn.disabled = true;
  launchConfetti();
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Confetti
function launchConfetti() {
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: -20,
    r: Math.random() * 10 + 4,
    color: ['#f5c518','#7c3aed','#a78bfa','#ff6b6b','#fff'][Math.floor(Math.random()*5)],
    vx: (Math.random() - 0.5) * 4,
    vy: Math.random() * 4 + 2,
    angle: Math.random() * 360,
    spin: (Math.random() - 0.5) * 6,
  }));

  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
      ctx.restore();
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;
      p.vy += 0.05;
    });
    if (pieces.some(p => p.y < canvas.height)) {
      frame = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  draw();
  setTimeout(() => { cancelAnimationFrame(frame); ctx.clearRect(0, 0, canvas.width, canvas.height); }, 4000);
}
