import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, ArrowDown, Github, Linkedin } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { personalInfo } from '../data/portfolioData';

/* ---- Space Background Canvas ---- */
function SpaceBackground() {
  const canvasRef = useRef(null);
  const [stars, setStars] = useState([]);
  const [particles, setParticles] = useState([]);
  const [diamonds, setDiamonds] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      // Generate stars
      const newStars = Array.from({ length: 150 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.8 + 0.2,
        blinkSpeed: Math.random() * 0.02 + 0.005,
        blinkOffset: Math.random() * Math.PI * 2,
        color: Math.random() > 0.6 ? '99,102,241' : Math.random() > 0.3 ? '6,182,212' : '139,92,246',
      }));

      // Generate floating particles
      const newParticles = Array.from({ length: 60 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? '99,102,241' : '6,182,212',
      }));

      // Generate geometric diamonds
      const newDiamonds = Array.from({ length: 8 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 80 + 40,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.001,
        opacity: Math.random() * 0.08 + 0.02,
        color: Math.random() > 0.5 ? '99,102,241' : '6,182,212',
      }));

      setStars(newStars);
      setParticles(newParticles);
      setDiamonds(newDiamonds);
    };

    const animate = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Draw stars
      stars.forEach((star) => {
        const blink = Math.sin(time * 1000 * star.blinkSpeed + star.blinkOffset) * 0.5 + 0.5;
        ctx.save();
        ctx.globalAlpha = star.opacity * blink;
        ctx.fillStyle = `rgba(${star.color}, 1)`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw connecting lines between nearby particles
      particles.forEach((p, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 120) * 0.06;
            ctx.strokeStyle = `rgba(99,102,241,1)`;
            ctx.lineWidth = 0.4;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }

        // Update particle position
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = `rgba(${p.color},1)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw geometric diamonds
      diamonds.forEach((diamond) => {
        diamond.rotation += diamond.rotationSpeed;
        ctx.save();
        ctx.translate(diamond.x, diamond.y);
        ctx.rotate(diamond.rotation);
        ctx.globalAlpha = diamond.opacity;
        ctx.strokeStyle = `rgba(${diamond.color},1)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const s = diamond.size;
        ctx.moveTo(0, -s / 2);
        ctx.lineTo(s / 2, 0);
        ctx.lineTo(0, s / 2);
        ctx.lineTo(-s / 2, 0);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        // Wrap around screen
        if (diamond.x < -diamond.size) diamond.x = width + diamond.size;
        if (diamond.x > width + diamond.size) diamond.x = -diamond.size;
        if (diamond.y < -diamond.size) diamond.y = height + diamond.size;
        if (diamond.y > height + diamond.size) diamond.y = -diamond.size;
      });

      // Draw glowing orbs
      const orb1X = width * 0.15 + Math.sin(time * 0.3) * 100;
      const orb1Y = height * 0.2 + Math.cos(time * 0.2) * 80;
      const orb2X = width * 0.85 + Math.sin(time * 0.25) * 120;
      const orb2Y = height * 0.75 + Math.cos(time * 0.35) * 100;

      // Orb 1 glow
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, 300);
      grad1.addColorStop(0, 'rgba(99,102,241,0.12)');
      grad1.addColorStop(1, 'rgba(99,102,241,0)');
      ctx.fillStyle = grad1;
      ctx.beginPath();
      ctx.arc(orb1X, orb1Y, 300, 0, Math.PI * 2);
      ctx.fill();

      // Orb 2 glow
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, 300);
      grad2.addColorStop(0, 'rgba(6,182,212,0.08)');
      grad2.addColorStop(1, 'rgba(6,182,212,0)');
      ctx.fillStyle = grad2;
      ctx.beginPath();
      ctx.arc(orb2X, orb2Y, 300, 0, Math.PI * 2);
      ctx.fill();

      animId = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [stars.length, particles.length, diamonds.length]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

/* ---- Professional Titles for Type Animation ---- */
const professionalTitles = [
  'System Administration',
  'Network Engineering',
  'Web Development',
  'IT Infrastructure',
  'UI/UX Design',
];

/* ---- Profile Avatar ---- */
function ProfileAvatar() {
  return (
    <div className="relative flex justify-center lg:justify-end">
      {/* Outer glow ring */}
      <motion.div
        animate={{
          scale: [1, 1.02, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500/20 via-transparent to-accent-cyan/20 blur-3xl"
        style={{ margin: '-30px', width: '460px', height: '460px' }}
      />

      {/* Rotating border ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-primary-500/30"
        style={{ margin: '-8px', width: '416px', height: '416px' }}
      />

      {/* Inner rotating ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-accent-cyan/20"
        style={{ margin: '-16px', width: '432px', height: '432px' }}
      />

      {/* Geometric diamond decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
        style={{ margin: '-60px', width: '520px', height: '520px' }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ rotate: i * 90 }}
            animate={{ rotate: i * 90 + 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-primary-500/10"
            style={{
              width: '200px',
              height: '200px',
              transformOrigin: 'center center',
              transform: 'rotate(45deg)',
            }}
          />
        ))}
      </motion.div>

      {/* Profile Image Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
        whileHover={{ scale: 1.03 }}
        className="relative w-[400px] h-[400px] sm:w-[380px] sm:h-[380px] rounded-full overflow-hidden
                   border-2 border-primary-500/40 shadow-[0_0_80px_-10px_rgba(99,102,241,0.5)]"
        style={{
          boxShadow:
            '0 0 80px -10px rgba(99,102,241,0.5), 0 0 160px -20px rgba(6,182,212,0.3), inset 0 0 60px rgba(99,102,241,0.1)',
        }}
      >
        <img
          src={personalInfo.profileImage}
          alt={`${personalInfo.name} - IT Professional`}
          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
          loading="eager"
        />

        {/* Inner subtle glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-accent-cyan/5 pointer-events-none" />

        {/* Status indicator */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
          className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 rounded-full
                     bg-dark-900/90 backdrop-blur-sm border border-emerald-500/40 shadow-lg text-xs font-medium text-emerald-400"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for opportunities
        </motion.div>
      </motion.div>

      {/* Floating particles around avatar */}
      <div className="absolute inset-0 pointer-events-none" style={{ margin: '-40px' }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1, 0], opacity: [0, 0.6, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.25,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-gradient-to-r from-primary-400 to-accent-cyan"
            style={{
              width: '6px',
              height: '6px',
              left: '50%',
              top: '50%',
              transformOrigin: `center ${200 + Math.random() * 60}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ---- Main Hero ---- */
export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#080814' }}
    >
      {/* Space Background */}
      <SpaceBackground />

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/5 via-transparent to-accent-cyan-900/5 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-5rem)]">

          {/* Left – Text Content */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            {/* Greeting */}
            <motion.p variants={item} className="text-primary-400 text-lg sm:text-xl mb-4 font-mono tracking-wider">
              Hi, I am
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={item}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.05] mb-6"
              style={{ letterSpacing: '-0.03em' }}
            >
              <span className="text-white">Mebit</span>{' '}
              <span className="gradient-text">Dereje</span>
            </motion.h1>

            {/* Animated Professional Titles */}
            <motion.div variants={item} className="min-h-[3.5rem] mb-8 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-slate-400 text-xl sm:text-2xl font-medium whitespace-nowrap">
                I am a motivated IT professional specializing in:
              </span>
              <TypeAnimation
                sequence={professionalTitles.flatMap(t => [t, 2500])}
                wrapper="span"
                speed={60}
                deletionSpeed={40}
                repeat={Infinity}
                className="gradient-text-alt text-xl sm:text-2xl font-semibold whitespace-nowrap min-w-[300px]"
              />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={item}
              className="text-slate-400 text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
            >
              Building robust systems, scalable networks, and elegant digital experiences.
              Passionate about infrastructure, automation, and clean code.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-primary group w-full sm:w-auto"
              >
                <Download size={18} className="transition-transform group-hover:translate-y-1" />
                View My Resume
              </a>
              <button
                onClick={scrollToContact}
                className="btn-outline group w-full sm:w-auto"
              >
                <Mail size={18} className="transition-transform group-hover:translate-x-1" />
                Contact Me
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={item} className="flex gap-4 justify-center lg:justify-start">
              {[
                { href: personalInfo.github, icon: Github, label: 'GitHub' },
                { href: personalInfo.linkedin, icon: Linkedin, label: 'LinkedIn' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex items-center gap-2 px-4 py-3 rounded-xl glass-card text-slate-400
                             hover:text-primary-400 hover:border-primary-500/40 hover:bg-primary-500/10
                             transition-all duration-300 hover:-translate-y-1 text-sm font-medium"
                >
                  <Icon size={18} className="transition-transform group-hover:scale-110" />
                  {label}
                </a>
              ))}
            </motion.div>

            {/* Scroll indicator */}
            <motion.button
              onClick={scrollToContact}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 8, 0] }}
              transition={{ delay: 2.5, duration: 2, repeat: Infinity }}
              className="mt-16 mx-auto lg:mx-0 flex flex-col items-center gap-2 text-slate-500 hover:text-primary-400 transition-colors cursor-pointer"
              aria-label="Scroll down"
            >
              <span className="text-xs font-mono tracking-wider uppercase">Scroll</span>
              <ArrowDown size={20} />
            </motion.button>
          </motion.div>

          {/* Right – Profile Avatar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
            className="hidden lg:block"
          >
            <ProfileAvatar />
          </motion.div>
        </div>

        {/* Mobile Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="lg:hidden mt-12"
        >
          <div className="flex justify-center">
            <ProfileAvatar />
          </div>
        </motion.div>
      </div>
    </section>
  );
}