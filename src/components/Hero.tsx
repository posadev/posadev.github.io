import React from 'react';
import posadevLogo from '/media-kit/posadev_logo_blanco.png';
import Win from '@/components/Win';

const Hero = () => (
  <section id="inicio" aria-labelledby="hero-title">
    <Win
      title="📁 Posadev 2026"
      showScrollbar
    >
      {/* Logo + COMUNIDADES.JOIN() en la misma caja rosa con scanlines */}
      <div className="hero-logo" id="hero-title" aria-label="POSADEV — COMUNIDADES.JOIN()">
        <img
          src={posadevLogo}
          alt="POSADEV 2026"
        />
      </div>

      {/* Descripción en color rosa */}
      <p className="hero-tag">
        <span className="hero-tag-code">// </span>
        Una conferencia de software organizada por y para
        developers — un día entero, cuatro tracks, una piñata.
      </p>

      {/* CTAs */}
      <div className="hero-ctas">
        {/*<a href="#programa" className="retro-btn ghost">Ver programa</a>*/}
        {/*<a href="#cfp" className="retro-btn ghost">Postular charla</a>*/}
      </div>
    </Win>
  </section>
);

export default Hero;