'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { fetchWithAuth, clearAuthToken } from '../lib/fetchWithAuth';
import { getFavoriteIds, toggleFavorite } from '../lib/favorites';

export default function HomePage() {
  const [cars, setCars] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [make, setMake] = useState('');
  const [sort, setSort] = useState('scrapedAt_desc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minYear, setMinYear] = useState('');
  const [maxYear, setMaxYear] = useState('');
  const [minMileage, setMinMileage] = useState('');
  const [maxMileage, setMaxMileage] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  const displayedCars = useMemo(() => {
    if (!showFavorites) return cars;
    return cars.filter((car) => favorites.includes(car.id));
  }, [cars, favorites, showFavorites]);

  const displayTotal = showFavorites ? favorites.length : total;
  const totalPages = showFavorites ? 1 : Math.max(1, Math.ceil(total / limit));

  useEffect(() => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    setFavorites(getFavoriteIds());

    const fetchCars = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          make,
          sort,
        });

        if (minPrice) query.set('minPrice', minPrice);
        if (maxPrice) query.set('maxPrice', maxPrice);
        if (minYear) query.set('minYear', minYear);
        if (maxYear) query.set('maxYear', maxYear);
        if (minMileage) query.set('minMileage', minMileage);
        if (maxMileage) query.set('maxMileage', maxMileage);

        const res = await fetchWithAuth(`/api/cars?${query.toString()}`);
        const data = await res.json();
        if (res.ok) {
          setCars(data.cars);
          setTotal(data.total);
        } else if (res.status === 401) {
          clearAuthToken();
          setError('Session expired or invalid token. Redirecting to login...');
          setTimeout(() => router.push('/login'), 300);
        } else {
          setError(data.error || 'Failed to fetch cars');
        }
      } catch (err) {
        setError('An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [page, make, sort, limit, minPrice, maxPrice, minYear, maxYear, minMileage, maxMileage, router]);

  if (loading && cars.length === 0) return <div style={{ color: 'white', padding: '50px', textAlign: 'center' }}>Loading listings...</div>;

  return (
    <div className="container">
      <header className="header-container">
        <h1 className="header-title text-gradient">Million Miles <span className="text-gradient-primary">Cars</span></h1>

        <div className="header-actions">
          <button
            className="vibrant-button"
            style={{ opacity: showFavorites ? 1 : 0.75 }}
            onClick={() => setShowFavorites((prev) => !prev)}
          >
            {showFavorites ? 'Showing favorites' : 'Show favorites'}
          </button>

          <button className="vibrant-button" onClick={() => { localStorage.removeItem('token'); sessionStorage.removeItem('token'); router.push('/login'); }}>
            Logout
          </button>
        </div>
      </header>

      <section className="filters-section">
        <div>
          <label className="filter-group-title">Make</label>
          <select
            className="input-field"
            value={make}
            onChange={(e) => { setMake(e.target.value); setPage(1); }}
          >
            <option value="">Any make</option>
            <option value="Toyota">Toyota</option>
            <option value="Honda">Honda</option>
            <option value="Nissan">Nissan</option>
          </select>
        </div>

        <div>
          <label className="filter-group-title">Sort</label>
          <select
            className="input-field"
            value={sort}
            onChange={(e) => { setSort(e.target.value); setPage(1); }}
          >
            <option value="scrapedAt_desc">Newest</option>
            <option value="price_asc">Price ↑</option>
            <option value="price_desc">Price ↓</option>
            <option value="year_desc">Year ↓</option>
            <option value="year_asc">Year ↑</option>
          </select>
        </div>

        <div>
          <label className="filter-group-title">Price (min/max)</label>
          <div className="filter-inputs-row">
            <input
              className="input-field"
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <input
              className="input-field"
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="filter-group-title">Year (min/max)</label>
          <div className="filter-inputs-row">
            <input
              className="input-field"
              type="number"
              placeholder="Min"
              value={minYear}
              onChange={(e) => setMinYear(e.target.value)}
            />
            <input
              className="input-field"
              type="number"
              placeholder="Max"
              value={maxYear}
              onChange={(e) => setMaxYear(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="filter-group-title">Mileage (min/max)</label>
          <div className="filter-inputs-row">
            <input
              className="input-field"
              type="number"
              placeholder="Min"
              value={minMileage}
              onChange={(e) => setMinMileage(e.target.value)}
            />
            <input
              className="input-field"
              type="number"
              placeholder="Max"
              value={maxMileage}
              onChange={(e) => setMaxMileage(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
          <button
            className="vibrant-button"
            type="button"
            onClick={() => {
              setMake('');
              setMinPrice('');
              setMaxPrice('');
              setMinYear('');
              setMaxYear('');
              setMinMileage('');
              setMaxMileage('');
              setPage(1);
            }}
          >
            Reset filters
          </button>
        </div>
      </section>

      {error && <p style={{ color: '#ff4d4f', textAlign: 'center' }}>{error}</p>}

      {showFavorites && displayedCars.length === 0 ? (
        <div style={{ color: 'white', padding: '40px', textAlign: 'center' }}>
          You have no favorites yet. Click the heart on a listing to add it.
        </div>
      ) : (
        <div className="car-grid">
          {displayedCars.map((car) => {
            const isFav = favorites.includes(car.id);
            return (
              <div
                key={car.id}
                className="glass-card animate-fade-in"
                style={{ overflow: 'hidden', padding: '0', transition: 'transform 0.3s', position: 'relative' }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <div style={{ position: 'absolute', top: '14px', right: '14px', zIndex: 2 }}>
                  <button
                    className="vibrant-button"
                    style={{ padding: '8px 10px', fontSize: '0.9rem', opacity: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      const updated = toggleFavorite(car.id);
                      setFavorites(updated);
                    }}
                  >
                    {isFav ? '♥' : '♡'}
                  </button>
                </div>

                <div className="image-container" style={{ position: 'relative', width: '100%', height: '220px' }}>
                  <Image
                    src={car.imageUrl ? (car.imageUrl.startsWith('//') ? `https:${car.imageUrl}` : car.imageUrl) : '/favicon.ico'}
                    alt={car.model}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div style={{ padding: '20px' }}>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>{car.make} {car.model}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.7, fontSize: '0.9rem', marginBottom: '15px' }}>
                    <span>{car.year} | {car.mileage.toLocaleString()} km</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800 }} className="text-gradient-primary">¥{car.price.toLocaleString()}</span>
                    <button
                      className="vibrant-button"
                      style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                      onClick={() => router.push(`/cars/${car.id}`)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!showFavorites && (
        <div style={{ marginTop: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
          <button className="vibrant-button" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
          <span style={{ alignSelf: 'center', opacity: 0.8 }}>Page {page} of {totalPages}</span>
          <button className="vibrant-button" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
