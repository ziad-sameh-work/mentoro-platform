'use client';

import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
}: ButtonProps) {
  
  const getSizeStyles = (): React.CSSProperties => {
    switch (size) {
      case 'sm':
        return { padding: '8px 16px', fontSize: 14 };
      case 'lg':
        return { padding: '16px 32px', fontSize: 18 };
      default:
        return { padding: '12px 24px', fontSize: 16 };
    }
  };

  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'primary':
        return {
          background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
          color: '#FFFFFF',
          border: 'none',
          boxShadow: '0 4px 15px rgba(124, 58, 237, 0.4)',
        };
      case 'outline':
        return {
          background: 'transparent',
          color: '#D8B4FE',
          border: '2px solid #7C3AED',
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: '#D8B4FE',
          border: 'none',
        };
      default:
        return {};
    }
  };

  const baseStyles: React.CSSProperties = {
    fontFamily: "'Cairo', sans-serif",
    fontWeight: 600,
    borderRadius: 30,
    cursor: disabled ? 'not-allowed' : 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    transition: 'all 0.3s ease',
    opacity: disabled ? 0.5 : 1,
    ...getSizeStyles(),
    ...getVariantStyles(),
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={baseStyles}
      onMouseEnter={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(124, 58, 237, 0.5)';
        } else if (variant === 'outline') {
          e.currentTarget.style.background = '#7C3AED';
          e.currentTarget.style.color = '#FFFFFF';
        } else if (variant === 'ghost') {
          e.currentTarget.style.background = 'rgba(124, 58, 237, 0.2)';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(124, 58, 237, 0.4)';
        } else if (variant === 'outline') {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = '#D8B4FE';
        } else if (variant === 'ghost') {
          e.currentTarget.style.background = 'transparent';
        }
      }}
    >
      {children}
    </button>
  );
}
