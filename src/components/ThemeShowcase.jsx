import React from 'react';
import { FaPalette, FaCss3Alt, FaMagic, FaLayerGroup } from 'react-icons/fa';

const ThemeShowcase = () => {
  const features = [
    {
      id: 1,
      icon: <FaPalette style={{ color: 'var(--accent-pink)', fontSize: '2rem' }} />,
      title: 'Neon Cyberpunk Aesthetic',
      description: 'Exclusive dark-mode only theme featuring a deep #050816 background with vibrant cyan, purple, and neon pink accent glows.'
    },
    {
      id: 2,
      icon: <FaMagic style={{ color: 'var(--accent-cyan)', fontSize: '2rem' }} />,
      title: 'Glassmorphism Effects',
      description: 'Cards and panels use advanced rgba background colors and heavy backdrop-filter blurs to create a sleek frosted-glass appearance.'
    },
    {
      id: 3,
      icon: <FaCss3Alt style={{ color: 'var(--accent-orange)', fontSize: '2rem' }} />,
      title: 'Advanced CSS Animations',
      description: 'Custom keyframe animations including floating elements, pulsing neon shadows, 3D rotating globes, and sliding transitions.'
    },
    {
      id: 4,
      icon: <FaLayerGroup style={{ color: 'var(--accent-green)', fontSize: '2rem' }} />,
      title: 'Component Architecture',
      description: 'Built with React 19 and Vite, maintaining a highly scalable and reusable component-based architecture for maximum performance.'
    }
  ];

  return (
    <section className="theme-showcase-section" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
      <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Premium Architecture & Design</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', lineHeight: '1.6' }}>
          CryptoPulse is built from the ground up to showcase the bleeding edge of modern web design and robust React development practices.
        </p>
      </div>

      <div className="cards-grid">
        {features.map(feature => (
          <div key={feature.id} className="glass-panel crypto-card" style={{ padding: '2rem', textAlign: 'center', alignItems: 'center' }}>
            <div style={{ 
              background: 'rgba(255,255,255,0.05)', 
              borderRadius: '50%', 
              width: '80px', 
              height: '80px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginBottom: '1rem',
              boxShadow: '0 0 20px rgba(0,0,0,0.5)'
            }}>
              {feature.icon}
            </div>
            <h3 style={{ marginBottom: '1rem', color: '#fff' }}>{feature.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ThemeShowcase;
