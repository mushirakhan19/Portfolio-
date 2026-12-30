import type { ConnectOption } from '../data/sections';

export interface ContactFormValues {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!email) {
    errors.email = 'Please enter your work email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return errors;
}

export function hasContactFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function isFormEndpointConfigured(endpoint: string): boolean {
  const trimmed = endpoint.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isConnectPlaceholder(option: ConnectOption): boolean {
  if (option.isPlaceholder) return true;
  if (!option.href || option.href.startsWith('#')) return true;
  if (option.displayValue.includes('[ADD MY')) return true;
  return false;
}

export function formatContactDraft(values: ContactFormValues): string {
  const lines = [`Name: ${values.name.trim()}`, `Work Email: ${values.email.trim()}`];
  const company = values.company?.trim();
  if (company) {
    lines.push(`Company / Organisation: ${company}`);
  }
  lines.push('', values.message.trim());
  return lines.join('\n');
}
