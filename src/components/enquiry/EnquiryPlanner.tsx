'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { CountryRecord, TravelStyle } from '@/data/types';
import { calculateTripBudget } from '@/lib/budget';
import { formatUsd } from '@/lib/format';

interface EnquiryPlannerProps {
  countries: CountryRecord[];
  initialCountrySlug?: string;
}

interface ConfirmationPayload {
  referenceId: string;
  firstName: string;
  countryName: string;
  days: number;
  persons: number;
  date: string;
  email: string;
}

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

function getDefaultDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().split('T')[0];
}

export function EnquiryPlanner({
  countries,
  initialCountrySlug = '',
}: EnquiryPlannerProps) {
  const sortedCountries = useMemo(
    () => [...countries].sort((a, b) => a.name.localeCompare(b.name)),
    [countries]
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [countrySlug, setCountrySlug] = useState(initialCountrySlug);
  const [minDate, setMinDate] = useState('');
  const [date, setDate] = useState('');
  const [days, setDays] = useState(7);
  const [persons, setPersons] = useState(2);
  const [tier, setTier] = useState<TravelStyle>('mid');
  const [budgetOverride, setBudgetOverride] = useState<string>('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationPayload | null>(null);

  useEffect(() => {
    setMinDate(getTodayIso());
    setDate((prev) => prev || getDefaultDateIso());
  }, []);

  const selectedCountry = useMemo(
    () => countries.find((c) => c.slug === countrySlug) ?? null,
    [countries, countrySlug]
  );

  const breakdown = useMemo(
    () =>
      calculateTripBudget({
        country: selectedCountry,
        days,
        persons,
        tier,
      }),
    [selectedCountry, days, persons, tier]
  );

  const displayedBudget =
    budgetOverride !== '' ? budgetOverride : String(breakdown.total);

  function handleCountryChange(nextSlug: string) {
    setCountrySlug(nextSlug);
    setBudgetOverride('');
    if (errors.countrySlug) {
      setErrors((prev) => ({ ...prev, countrySlug: '' }));
    }
  }

  function handleTierChange(nextTier: TravelStyle) {
    setTier(nextTier);
    setBudgetOverride('');
  }

  function validateClient(): Record<string, string> {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim().length < 6) next.phone = 'Please enter a valid phone number.';
    if (!countrySlug) next.countrySlug = 'Please select a destination country.';
    if (!date) next.date = 'Please select an approximate travel date.';
    if (days < 1 || days > 60) next.days = 'Choose between 1 and 60 days.';
    if (persons < 1 || persons > 20) next.persons = 'Choose between 1 and 20 travellers.';
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBannerError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setBannerError('Please fill in the required fields highlighted below.');
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          city,
          countrySlug,
          date,
          days,
          persons,
          tier,
          budget: Number(displayedBudget) || breakdown.total,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setBannerError(data.error || 'Could not submit your enquiry. Please try again.');
        return;
      }

      setConfirmation(data as ConfirmationPayload);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setBannerError('Network error while sending your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setName('');
    setEmail('');
    setPhone('');
    setCity('');
    setCountrySlug('');
    setDate(getDefaultDateIso());
    setDays(7);
    setPersons(2);
    setTier('mid');
    setBudgetOverride('');
    setNotes('');
    setErrors({});
    setBannerError(null);
    setConfirmation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (confirmation) {
    const formattedDate = new Date(confirmation.date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return (
      <div className="enquiry-success" role="status" aria-live="polite">
        <div className="success-icon" aria-hidden="true">
          ✓
        </div>
        <h2>Enquiry received!</h2>
        <div className="ref-pill">Reference · {confirmation.referenceId}</div>
        <p>
          Thank you, <strong>{confirmation.firstName}</strong>!<br />
          Your <strong>{confirmation.days}-day {confirmation.countryName}</strong> escape for{' '}
          <strong>
            {confirmation.persons} {confirmation.persons === 1 ? 'traveller' : 'travellers'}
          </strong>{' '}
          departing around <strong>{formattedDate}</strong> has been received.
          <br />
          <br />
          A Resoo travel designer will email you at <strong>{confirmation.email}</strong> within 24
          hours.
        </p>
        <div className="actions">
          <button type="button" className="btn btn-gold" onClick={handleReset}>
            Plan another trip
          </button>
          <Link href="/explore" className="btn btn-outline">
            Explore destinations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="enquiry-layout">
      <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
        {bannerError ? (
          <div className="form-banner-error" role="alert">
            {bannerError}
          </div>
        ) : null}

        <div className="form-section">
          <h2>
            <span className="num">1</span> Your details
          </h2>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="enqName">
                Full name <span className="req">*</span>
              </label>
              <input
                type="text"
                id="enqName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. Priya Sharma"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <span className="field-error">{errors.name}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="enqEmail">
                Email <span className="req">*</span>
              </label>
              <input
                type="email"
                id="enqEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@email.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="enqPhone">
                Phone <span className="req">*</span>
              </label>
              <input
                type="tel"
                id="enqPhone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="+91 98765 43210"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="enqCity">Departing from</label>
              <input
                type="text"
                id="enqCity"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Mumbai, Delhi"
                autoComplete="address-level2"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>
            <span className="num">2</span> Trip details
          </h2>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="enqCountry">
                Destination country <span className="req">*</span>
              </label>
              <select
                id="enqCountry"
                value={countrySlug}
                onChange={(e) => handleCountryChange(e.target.value)}
                required
                aria-invalid={Boolean(errors.countrySlug)}
              >
                <option value="">Select a country…</option>
                {sortedCountries.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.countrySlug ? (
                <span className="field-error">{errors.countrySlug}</span>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="enqDate">
                Travel date <span className="req">*</span>
              </label>
              <input
                type="date"
                id="enqDate"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                aria-invalid={Boolean(errors.date)}
              />
              <span className="hint">Approximate departure date</span>
              {errors.date ? <span className="field-error">{errors.date}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="enqDays">
                Number of days <span className="req">*</span>
              </label>
              <input
                type="number"
                id="enqDays"
                min={1}
                max={60}
                value={days}
                onChange={(e) => setDays(Math.max(1, Math.min(60, Number(e.target.value) || 1)))}
                required
                aria-invalid={Boolean(errors.days)}
              />
              {errors.days ? <span className="field-error">{errors.days}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="enqPersons">
                Number of travellers <span className="req">*</span>
              </label>
              <input
                type="number"
                id="enqPersons"
                min={1}
                max={20}
                value={persons}
                onChange={(e) =>
                  setPersons(Math.max(1, Math.min(20, Number(e.target.value) || 1)))
                }
                required
                aria-invalid={Boolean(errors.persons)}
              />
              {errors.persons ? <span className="field-error">{errors.persons}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="enqTier">Travel style</label>
              <select
                id="enqTier"
                value={tier}
                onChange={(e) => handleTierChange(e.target.value as TravelStyle)}
              >
                <option value="backpacker">Backpacker — budget stays</option>
                <option value="mid">Moderate — 3–4 star comfort</option>
                <option value="luxury">Luxury — 5 star &amp; premium</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="enqBudget">Total budget (USD)</label>
              <input
                type="number"
                id="enqBudget"
                min={0}
                step={50}
                value={displayedBudget}
                onChange={(e) => setBudgetOverride(e.target.value)}
                placeholder="Auto-estimated"
              />
              <span className="hint">Auto-calculated — edit to override</span>
            </div>
          </div>

          <div className="form-field full-width">
            <label htmlFor="enqNotes">Special requests</label>
            <textarea
              id="enqNotes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Dietary needs, must-see sights, celebrations, accessibility requirements…"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-gold"
          style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
        >
          {submitting ? 'Sending enquiry…' : 'Send enquiry →'}
        </button>
        <p
          style={{
            fontSize: '0.72rem',
            color: 'var(--muted)',
            textAlign: 'center',
            marginTop: '10px',
            marginBottom: 0,
          }}
        >
          No obligation. Response within 24 hours. Your details are never shared.
        </p>
      </form>

      <aside className="enquiry-summary" aria-live="polite">
        <h2>Live estimate</h2>
        <div className="summary-row">
          <span className="k">Destination</span>
          {selectedCountry ? (
            <span className="v">
              {selectedCountry.flag} {selectedCountry.name}
            </span>
          ) : (
            <span className="v" style={{ opacity: 0.6 }}>
              Not selected
            </span>
          )}
        </div>
        <div className="summary-row">
          <span className="k">Duration</span>
          <span className="v">
            {days} day{days > 1 ? 's' : ''}
          </span>
        </div>
        <div className="summary-row">
          <span className="k">Travellers</span>
          <span className="v">
            {persons} {persons === 1 ? 'person' : 'people'}
          </span>
        </div>
        <div className="summary-row">
          <span className="k">Style</span>
          <span className="v">{tier.charAt(0).toUpperCase() + tier.slice(1)}</span>
        </div>
        <div className="summary-divider" />
        <div className="summary-row">
          <span className="k">Flights (est.)</span>
          <span className="v">{formatUsd(breakdown.flights)}</span>
        </div>
        <div className="summary-row">
          <span className="k">Accommodation</span>
          <span className="v">{formatUsd(breakdown.accommodation)}</span>
        </div>
        <div className="summary-row">
          <span className="k">Meals</span>
          <span className="v">{formatUsd(breakdown.meals)}</span>
        </div>
        <div className="summary-row">
          <span className="k">Activities</span>
          <span className="v">{formatUsd(breakdown.activities)}</span>
        </div>
        <div className="summary-row">
          <span className="k">Local transport</span>
          <span className="v">{formatUsd(breakdown.transport)}</span>
        </div>
        <div className="summary-row">
          <span className="k">Insurance</span>
          <span className="v">{formatUsd(breakdown.insurance)}</span>
        </div>
        <div className="summary-total">
          <span className="label">Estimated total</span>
          <span className="value">{formatUsd(breakdown.total)}</span>
        </div>
        <p className="summary-note">
          Indicative only. Final quote depends on dates, availability and preferences.
        </p>
      </aside>
    </div>
  );
}
