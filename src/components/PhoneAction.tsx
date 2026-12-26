import type { ReactNode } from 'react';

export function toTelHref(phone: string): string | null {
  const digits = phone.replace(/[^0-9+]/g, '');
  if (!/\d/.test(digits)) return null;
  return `tel:${digits}`;
}

interface PhoneActionProps {
  phone: string;
  onFallback: () => void;
  className: string;
  children: ReactNode;
}

export function PhoneAction({ phone, onFallback, className, children }: PhoneActionProps) {
  const telHref = toTelHref(phone);
  if (telHref) {
    return (
      <a href={telHref} className={className}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onFallback} className={className}>
      {children}
    </button>
  );
}
