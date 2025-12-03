'use client';

import { useState } from 'react';
import { stores, governorates } from '@/data/mockData';

export default function StoresPage() {
  const [selectedGovernorate, setSelectedGovernorate] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStores = stores.filter((store) => {
    const matchesGovernorate = selectedGovernorate === 'الكل' || store.governorate === selectedGovernorate;
    const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGovernorate && matchesSearch;
  });

  return (
    <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
      {/* Header Section */}
      <section style={{
        padding: 'clamp(40px, 6vw, 60px) 0',
        background: 'linear-gradient(180deg, #1A1333 0%, #0F0A1F 100%)',
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h1 style={{
              fontSize: 'clamp(28px, 5vw, 42px)',
              fontWeight: 800,
              color: '#fff',
              marginBottom: 16,
            }}>
              منافذ البيع
            </h1>
            <p style={{ color: '#8B7AA0', fontSize: 'clamp(14px, 2.5vw, 18px)', maxWidth: 500, margin: '0 auto' }}>
              وفرنالك منافذ تقدر تشتري من خلالها الأكواد والكتب في جميع المحافظات
            </p>
          </div>

          {/* Search & Filters */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            maxWidth: 800,
            margin: '0 auto',
          }}>
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="ابحث عن منفذ بيع..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 20px 16px 50px',
                  borderRadius: 16,
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  background: 'rgba(26, 19, 51, 0.8)',
                  color: '#fff',
                  fontSize: 16,
                  outline: 'none',
                }}
              />
              <svg
                style={{
                  position: 'absolute',
                  right: 20,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 20,
                  height: 20,
                  color: '#8B7AA0',
                }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Governorate Filter */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              {governorates.map((gov) => (
                <button
                  key={gov}
                  onClick={() => setSelectedGovernorate(gov)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 30,
                    border: '1px solid rgba(124, 58, 237, 0.3)',
                    background: selectedGovernorate === gov ? 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)' : 'transparent',
                    color: '#fff',
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {gov}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stores Grid */}
      <section style={{ padding: 'clamp(40px, 6vw, 60px) 0' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
          <p style={{ color: '#8B7AA0', marginBottom: 24, fontSize: 14 }}>
            عدد المنافذ: {filteredStores.length}
          </p>

          {filteredStores.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <p style={{ color: '#8B7AA0', fontSize: 18 }}>مفيش منافذ بيع تطابق البحث</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(20px, 3vw, 28px)',
            }}>
              {filteredStores.map((store) => (
                <div
                  key={store.id}
                  style={{
                    background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.9) 0%, rgba(15, 10, 31, 0.95) 100%)',
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    borderRadius: 24,
                    padding: 'clamp(24px, 4vw, 32px)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(124, 58, 237, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.2)';
                  }}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
                    <div style={{
                      width: 56,
                      height: 56,
                      borderRadius: 14,
                      background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)',
                      border: '1px solid rgba(124, 58, 237, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <svg style={{ width: 28, height: 28, color: '#A78BFA' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <h3 style={{ color: '#fff', fontWeight: 700, fontSize: 18, marginBottom: 4 }}>
                        {store.name}
                      </h3>
                      <span style={{
                        display: 'inline-block',
                        background: 'rgba(124, 58, 237, 0.2)',
                        color: '#D8B4FE',
                        fontSize: 12,
                        padding: '4px 12px',
                        borderRadius: 20,
                      }}>
                        {store.governorate} - {store.area}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {/* Address */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <svg style={{ width: 18, height: 18, color: '#8B7AA0', flexShrink: 0, marginTop: 2 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span style={{ color: '#8B7AA0', fontSize: 14, lineHeight: 1.6 }}>{store.address}</span>
                    </div>

                    {/* Phone */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <svg style={{ width: 18, height: 18, color: '#8B7AA0', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <a href={`tel:${store.phone}`} style={{ color: '#A78BFA', fontSize: 14, textDecoration: 'none' }}>
                        {store.phone}
                      </a>
                    </div>

                    {/* Working Hours */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <svg style={{ width: 18, height: 18, color: '#8B7AA0', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span style={{ color: '#8B7AA0', fontSize: 14 }}>{store.workingHours}</span>
                    </div>
                  </div>

                  {/* Action */}
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(store.address + ' ' + store.governorate)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      marginTop: 20,
                      padding: '12px',
                      borderRadius: 12,
                      background: 'rgba(124, 58, 237, 0.15)',
                      border: '1px solid rgba(124, 58, 237, 0.3)',
                      color: '#D8B4FE',
                      fontSize: 14,
                      fontWeight: 500,
                      textDecoration: 'none',
                      transition: 'all 0.2s',
                    }}
                  >
                    <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    افتح في الخريطة
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
