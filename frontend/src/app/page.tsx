'use client';

import { useEffect, useState } from 'react';
import { CATEGORIES, QuoteRequest } from '@/types/request';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function HomePage() {
  const [requests, setRequests] = useState<QuoteRequest[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [budgetAed, setBudgetAed] = useState('');
  const [city, setCity] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [formMessage, setFormMessage] = useState('');

  const loadRequests = async (cat: string) => {
    setLoading(true);
    setFetchError('');
    try {
      const query = cat !== 'All' ? `?category=${encodeURIComponent(cat)}` : '';
      const res = await fetch(`${API_URL}/api/requests${query}`);
      if (!res.ok) throw new Error('Could not load requests.');
      const data: QuoteRequest[] = await res.json();
      setRequests(data);
    } catch {
      setFetchError('Unable to reach the server. Please make sure the API is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests(selectedCategory);
  }, [selectedCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setFormMessage('');

    try {
      const res = await fetch(`${API_URL}/api/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          budgetAed: Number(budgetAed),
          city,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.details) {
          setFieldErrors(data.details);
        } else {
          setFormMessage(data.error || 'Failed to submit request.');
        }
        return;
      }

      setTitle('');
      setBudgetAed('');
      setCity('');
      setFormMessage('Quote request posted successfully!');
      await loadRequests(selectedCategory);
    } catch {
      setFormMessage('Network error while submitting request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="gms-container">
      {/* Page Header */}
      <header className="gms-page-header">
        <h1 className="gms-page-title">GetMyServ — Request a Quote</h1>
        <p className="gms-page-subtitle">
          Post a service request in AED and track how many provider quotes it has received.
        </p>
      </header>

      {/* Main Content */}
      <main className="gms-layout-grid">
        {/* Left: New Request Form */}
        <section className="gms-card gms-form-card" aria-label="New Request Form">
          <h2 className="gms-form-title">New Request</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="gms-form-group">
              <label className="gms-form-label" htmlFor="title">
                Title
              </label>
              <input
                className="gms-form-input"
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Deep clean 2BHK apartment"
              />
              {fieldErrors.title && (
                <p className="gms-error-text">{fieldErrors.title[0]}</p>
              )}
            </div>

            <div className="gms-form-group">
              <label className="gms-form-label" htmlFor="category">
                Category
              </label>
              <div className="gms-select-wrapper">
                <select
                  className="gms-form-select"
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              {fieldErrors.category && (
                <p className="gms-error-text">{fieldErrors.category[0]}</p>
              )}
            </div>

            <div className="gms-form-group">
              <label className="gms-form-label" htmlFor="budget">
                Budget (AED)
              </label>
              <input
                className="gms-form-input"
                type="number"
                id="budget"
                min="1"
                value={budgetAed}
                onChange={(e) => setBudgetAed(e.target.value)}
                placeholder="e.g. 450"
              />
              {fieldErrors.budgetAed && (
                <p className="gms-error-text">{fieldErrors.budgetAed[0]}</p>
              )}
            </div>

            <div className="gms-form-group">
              <label className="gms-form-label" htmlFor="city">
                City
              </label>
              <input
                className="gms-form-input"
                type="text"
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Dubai"
              />
              {fieldErrors.city && (
                <p className="gms-error-text">{fieldErrors.city[0]}</p>
              )}
            </div>

            {formMessage && (
              <p
                className={
                  formMessage.includes('successfully')
                    ? 'gms-success-text'
                    : 'gms-form-error-banner'
                }
              >
                {formMessage}
              </p>
            )}

            <button
              type="submit"
              className="gms-btn-submit"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Quote Request'}
            </button>
          </form>
        </section>

        {/* Right: Requests List */}
        <section aria-label="Service Requests">
          <div className="gms-requests-header">
            <h2 className="gms-requests-title">
              Requests <span className="gms-count-badge">({requests.length})</span>
            </h2>
            <div className="gms-select-wrapper">
              <select
                className="gms-filter-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {fetchError && <div className="gms-alert-error">{fetchError}</div>}

          {loading ? (
            <div className="gms-card gms-empty-state">
              <p>Loading requests...</p>
            </div>
          ) : requests.length === 0 ? (
            <div className="gms-card gms-empty-state">
              <h3>No requests found</h3>
              <p>Try selecting a different category or submit a new quote request.</p>
            </div>
          ) : (
            <div className="gms-requests-list">
              {requests.map((item) => {
                const quoteLabel = `${item.quoteCount} ${
                  item.quoteCount === 1 ? 'Quote' : 'Quotes'
                }`;
                return (
                  <article key={item.id} className="gms-request-card gms-card">
                    <div className="gms-request-info">
                      <div className="gms-request-meta">
                        <span className="gms-category-pill">{item.category}</span>
                        <span className="gms-city-label">{item.city}</span>
                      </div>
                      <h3 className="gms-request-title">{item.title}</h3>
                      <p className="gms-request-budget">
                        Budget: AED {item.budgetAed.toLocaleString()}
                      </p>
                    </div>
                    <div
                      className={`gms-quotes-badge ${
                        item.quoteCount > 0 ? 'highlight' : ''
                      }`}
                    >
                      {quoteLabel}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}