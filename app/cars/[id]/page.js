'use client';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { fetchWithAuth } from '../../../lib/fetchWithAuth';

export default function CarDetailPage({ params }) {
  const { id } = params;
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchCarDetails = async () => {
      try {
        const res = await fetchWithAuth(`/api/cars/${id}`);
        const data = await res.json();

        if (res.status === 401) {
          localStorage.removeItem('token');
          router.push('/login');
          return;
        }

        if (res.ok) {
          setCar(data);
        } else {
          setError(data.error || 'Failed to fetch car details');
        }
      } catch (err) {
        setError('An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id, router]);

  if (loading) return <div style={{ color: 'white', padding: '50px', textAlign: 'center' }}>Loading car details...</div>;
  if (error) return <div style={{ color: '#ff4d4f', padding: '50px', textAlign: 'center' }}>{error}</div>;
  if (!car) return <div style={{ color: 'white', padding: '50px', textAlign: 'center' }}>Car not found</div>;

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <button 
        onClick={() => router.back()} 
        className="vibrant-button" 
        style={{ marginBottom: '30px', padding: '10px 20px', fontSize: '0.9rem' }}
      >
        ← Back to Listings
      </button>

      <div className="glass-card animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px', padding: '40px' }}>
        <div style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.5)', position: 'relative', minHeight: '250px' }}>
          <Image
            src={car.imageUrl || '/favicon.ico'}
            alt={car.model}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          <div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5rem', fontWeight: 800 }}>{car.make} {car.model}</h1>
            <p style={{ fontSize: '1.2rem', opacity: 0.7, margin: 0 }}>ID: #{car.id} | Scraped: {new Date(car.scrapedAt).toLocaleDateString()}</p>
          </div>

          <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--secondary)', margin: '10px 0' }}>
            ¥{car.price.toLocaleString()}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', borderTop: '1px solid var(--border)', paddingTop: '25px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <span style={{ fontSize: '0.8rem', opacity: 0.6, textTransform: 'uppercase' }}>Year</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{car.year}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <span style={{ fontSize: '0.8rem', opacity: 0.6, textTransform: 'uppercase' }}>Mileage</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{car.mileage.toLocaleString()} km</span>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
            <a href={car.detailUrl} target="_blank" rel="noopener noreferrer" className="vibrant-button" style={{ textAlign: 'center', textDecoration: 'none' }}>
              View on CarSensor
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
