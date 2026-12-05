import { NextResponse } from 'next/server';
import { COUNTRY_BY_NAME, COUNTRY_BY_SLUG } from '@/data';
import type { TravelStyle } from '@/data/types';

interface EnquiryRequestBody {
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  countrySlug?: string;
  date?: string;
  days?: number;
  persons?: number;
  tier?: TravelStyle;
  budget?: number;
  notes?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: EnquiryRequestBody;
  try {
    body = (await req.json()) as EnquiryRequestBody;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const phone = (body.phone ?? '').trim();
  const countryKey = (body.countrySlug ?? '').trim();
  const date = (body.date ?? '').trim();
  const days = Number(body.days);
  const persons = Number(body.persons);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(email)) fieldErrors.email = 'Please enter a valid email address.';
  if (phone.length < 6) fieldErrors.phone = 'Please enter a valid phone number.';

  const country =
    COUNTRY_BY_SLUG.get(countryKey) ?? COUNTRY_BY_NAME.get(countryKey) ?? null;
  if (!country) fieldErrors.countrySlug = 'Please select a valid destination country.';

  if (!date || Number.isNaN(Date.parse(date))) {
    fieldErrors.date = 'Please choose an approximate travel date.';
  }
  if (!Number.isFinite(days) || days < 1 || days > 60) {
    fieldErrors.days = 'Duration must be between 1 and 60 days.';
  }
  if (!Number.isFinite(persons) || persons < 1 || persons > 20) {
    fieldErrors.persons = 'Travellers must be between 1 and 20.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: 'Please review the highlighted fields.', fieldErrors },
      { status: 422 }
    );
  }

  const referenceId = `RES-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  return NextResponse.json(
    {
      referenceId,
      receivedAt: new Date().toISOString(),
      countryName: country!.name,
      countrySlug: country!.slug,
      days: Math.round(days),
      persons: Math.round(persons),
      date,
      email,
      firstName: name.split(/\s+/)[0],
    },
    { status: 201 }
  );
}
