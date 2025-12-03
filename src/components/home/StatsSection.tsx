'use client';

import { stats } from '@/data/mockData';

export default function StatsSection() {
  return (
    <section style={{
      padding: 'clamp(40px, 6vw, 60px) 0',
      background: 'linear-gradient(180deg, #0D1B2A 0%, #0F0A1F 100%)',
      position: 'relative',
    }}>
      {/* Top Line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.3), transparent)',
      }} />

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 16px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 'clamp(16px, 4vw, 32px)',
        }}>
          {stats.map((stat, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(26, 19, 51, 0.6)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(124, 58, 237, 0.2)',
                borderRadius: 16,
                padding: 'clamp(16px, 4vw, 28px)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.2)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{
                fontSize: 'clamp(24px, 6vw, 40px)',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: 8,
              }}>
                {stat.value}
              </div>
              <div style={{ 
                color: '#8B7AA0', 
                fontSize: 'clamp(12px, 2.5vw, 16px)',
                fontWeight: 500,
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
