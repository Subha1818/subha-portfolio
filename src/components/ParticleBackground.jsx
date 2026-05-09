import { useEffect, useRef } from "react";

class Particle {
  constructor(x, y, dx, dy, size, color, ctx, width, height, mouse) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.size = size;
    this.color = color;
    this.ctx = ctx;
    this.width = width;
    this.height = height;
    this.mouse = mouse;
  }

  draw() {
    this.ctx.beginPath();
    this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
    this.ctx.fillStyle = this.color;
    this.ctx.fill();
    this.ctx.closePath();
  }

  update(width, height) {
    this.width = width;
    this.height = height;

    if (this.x + this.size > this.width || this.x - this.size < 0) this.dx = -this.dx;
    if (this.y + this.size > this.height || this.y - this.size < 0) this.dy = -this.dy;

    this.x += this.dx;
    this.y += this.dy;

    // Mouse interactivity
    if (this.mouse.x !== null && this.mouse.y !== null) {
      let dx = this.mouse.x - this.x;
      let dy = this.mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < this.mouse.radius) {
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const maxDistance = this.mouse.radius;
        const force = (maxDistance - distance) / maxDistance;
        const directionX = forceDirectionX * force * 2;
        const directionY = forceDirectionY * force * 2;
        
        this.x -= directionX;
        this.y -= directionY;
      }
    }

    this.draw();
  }
}

function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let particlesArray = [];
    let width = window.innerWidth;
    let height = window.innerHeight;

    let mouse = {
      x: null,
      y: null,
      radius: 100
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      init();
    };

    const handleMouseMove = (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    };
    
    const handleMouseOut = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseOut);

    function init() {
      particlesArray = [];
      const numberOfParticles = Math.floor((width * height) / 15000); // Low density
      
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 2 + 0.5;
        const x = Math.random() * (width - size * 2) + size;
        const y = Math.random() * (height - size * 2) + size;
        const dx = (Math.random() - 0.5) * 0.5; // Slow movement
        const dy = (Math.random() - 0.5) * 0.5;
        
        // Pick colors: Cyber Green (#00FF9C) or Cyber Panel Accent (#0F172A)
        const color = Math.random() > 0.3 ? 'rgba(0, 255, 156, 0.4)' : 'rgba(124, 249, 198, 0.3)';
        
        particlesArray.push(new Particle(x, y, dx, dy, size, color, ctx, width, height, mouse));
      }
    }

    function connect() {
      let opacityValue = 1;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          let distance = 
            ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
            ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
          
          if (distance < (width / 7) * (height / 7)) {
            opacityValue = 1 - (distance / 15000);
            ctx.strokeStyle = `rgba(0, 255, 156, ${opacityValue * 0.15})`; // Cyber green connections
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update(width, height);
      }
      connect();
    }

    handleResize();
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
}

export default ParticleBackground;
