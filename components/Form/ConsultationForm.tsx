'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

interface FormData {
  name: string;
  email: string;
  company: string;
  role: string;
  challenge: string;
  phone?: string;
  service?: string;
}

const roles = ['CTO', 'CFO', 'COO', 'VP Finance', 'VP Engineering', 'VP Operations', 'CEO/Founder', 'Director', 'Other'];
const services = ['IT Delivery Centers', 'Finance & Accounting', 'HR Outsourcing', 'BPO / Back-Office', 'Multiple Services'];

interface Props {
  onSuccess?: () => void;
  className?: string;
}

export default function ConsultationForm({ onSuccess, className = '' }: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    setErrorMessage('');
    try {
      await axios.post('/api/contact', data);
      setStatus('success');
      reset();
      onSuccess?.();
    } catch (err: unknown) {
      setStatus('error');
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        setErrorMessage(err.response.data.message);
      } else {
        setErrorMessage('Something went wrong. Please email us directly at hello@arthavex.com');
      }
    }
  };

  if (status === 'success') {
    return (
      <div className={`flex flex-col items-center justify-center py-10 text-center gap-4 ${className}`} role="alert" aria-live="polite">
        <div className="w-16 h-16 rounded-full bg-success/15 border border-success/30 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success check-draw" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white">You&apos;re all set!</h3>
        <p className="text-secondary-300 text-sm max-w-xs">
          We&apos;ll review your details and reach out within 2 business hours to schedule your consultation.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="btn-ghost text-sm text-secondary-400 hover:text-white mt-2"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`flex flex-col gap-4 ${className}`}
      noValidate
      aria-label="Consultation request form"
    >
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-name" className="form-label">Full Name <span className="text-danger" aria-hidden="true">*</span></label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            className={`form-input ${errors.name ? 'border-danger focus:border-danger focus:ring-danger/20' : ''}`}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
            aria-invalid={!!errors.name}
            {...register('name', { required: 'Full name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })}
          />
          {errors.name && <span id="cf-name-error" className="form-error" role="alert">{errors.name.message}</span>}
        </div>
        <div>
          <label htmlFor="cf-email" className="form-label">Work Email <span className="text-danger" aria-hidden="true">*</span></label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            className={`form-input ${errors.email ? 'border-danger focus:border-danger focus:ring-danger/20' : ''}`}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
            aria-invalid={!!errors.email}
            {...register('email', {
              required: 'Work email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address' },
            })}
          />
          {errors.email && <span id="cf-email-error" className="form-error" role="alert">{errors.email.message}</span>}
        </div>
      </div>

      {/* Company + Role */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-company" className="form-label">Company <span className="text-danger" aria-hidden="true">*</span></label>
          <input
            id="cf-company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Corp"
            className={`form-input ${errors.company ? 'border-danger focus:border-danger focus:ring-danger/20' : ''}`}
            aria-invalid={!!errors.company}
            {...register('company', { required: 'Company name is required' })}
          />
          {errors.company && <span className="form-error" role="alert">{errors.company.message}</span>}
        </div>
        <div>
          <label htmlFor="cf-role" className="form-label">Your Role <span className="text-danger" aria-hidden="true">*</span></label>
          <select
            id="cf-role"
            className={`form-input ${errors.role ? 'border-danger' : ''}`}
            aria-invalid={!!errors.role}
            {...register('role', { required: 'Please select your role' })}
          >
            <option value="">Select your role</option>
            {roles.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          {errors.role && <span className="form-error" role="alert">{errors.role.message}</span>}
        </div>
      </div>

      {/* Service interest */}
      <div>
        <label htmlFor="cf-service" className="form-label">Service Interest</label>
        <select id="cf-service" className="form-input" {...register('service')}>
          <option value="">Select a service (optional)</option>
          {services.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Challenge */}
      <div>
        <label htmlFor="cf-challenge" className="form-label">What challenge are you trying to solve? <span className="text-danger" aria-hidden="true">*</span></label>
        <textarea
          id="cf-challenge"
          rows={4}
          placeholder="e.g. We need to scale our dev team by 10x without blowing our budget, or we want to outsource AP/AR to reduce our accounting overhead..."
          className={`form-input resize-none ${errors.challenge ? 'border-danger' : ''}`}
          aria-invalid={!!errors.challenge}
          {...register('challenge', { required: 'Please describe your challenge', minLength: { value: 20, message: 'Please provide at least 20 characters' } })}
        />
        {errors.challenge && <span className="form-error" role="alert">{errors.challenge.message}</span>}
      </div>

      {/* Phone (optional) */}
      <div>
        <label htmlFor="cf-phone" className="form-label">Phone (optional)</label>
        <input
          id="cf-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+1 (555) 000-0000"
          className="form-input"
          {...register('phone')}
        />
      </div>

      {/* Error message */}
      {status === 'error' && (
        <div className="flex items-start gap-2 p-3 bg-danger/10 border border-danger/30 rounded-xl text-sm text-danger" role="alert" aria-live="polite">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full justify-center py-4 text-base mt-1"
        aria-busy={status === 'loading'}
      >
        {status === 'loading' ? (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="spin" aria-hidden="true">
              <line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" />
              <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" /><line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
              <line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" /><line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
            </svg>
            Submitting...
          </>
        ) : (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Schedule My Free Consultation
          </>
        )}
      </button>

      <p className="text-xs text-secondary-500 text-center">
        By submitting, you agree to our{' '}
        <a href="/privacy" className="underline hover:text-secondary-300">Privacy Policy</a>.
        No spam — we respond within 2 business hours.
      </p>
    </form>
  );
}
