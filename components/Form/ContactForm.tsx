'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface Props {
  onSuccess?: () => void;
  className?: string;
}

export default function ContactForm({ onSuccess, className = '' }: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      await axios.post('/api/contact', { ...data, type: 'contact' });
      setStatus('success');
      reset();
      onSuccess?.();
    } catch {
      setStatus('error');
      setErrorMessage('Unable to send message. Please email us at hello@arthavex.com');
    }
  };

  if (status === 'success') {
    return (
      <div className={`text-center py-8 ${className}`} role="alert" aria-live="polite">
        <div className="w-12 h-12 rounded-full bg-success/15 border border-success/30 flex items-center justify-center mx-auto mb-3">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-bold text-white mb-1">Message sent!</h3>
        <p className="text-sm text-secondary-400">We&apos;ll reply within 2 business hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`flex flex-col gap-4 ${className}`} noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ct-name" className="form-label">Name <span className="text-danger">*</span></label>
          <input
            id="ct-name"
            type="text"
            placeholder="Your name"
            className={`form-input ${errors.name ? 'border-danger' : ''}`}
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && <span className="form-error">{errors.name.message}</span>}
        </div>
        <div>
          <label htmlFor="ct-email" className="form-label">Email <span className="text-danger">*</span></label>
          <input
            id="ct-email"
            type="email"
            placeholder="you@company.com"
            className={`form-input ${errors.email ? 'border-danger' : ''}`}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
            })}
          />
          {errors.email && <span className="form-error">{errors.email.message}</span>}
        </div>
      </div>

      <div>
        <label htmlFor="ct-subject" className="form-label">Subject <span className="text-danger">*</span></label>
        <input
          id="ct-subject"
          type="text"
          placeholder="How can we help?"
          className={`form-input ${errors.subject ? 'border-danger' : ''}`}
          {...register('subject', { required: 'Subject is required' })}
        />
        {errors.subject && <span className="form-error">{errors.subject.message}</span>}
      </div>

      <div>
        <label htmlFor="ct-message" className="form-label">Message <span className="text-danger">*</span></label>
        <textarea
          id="ct-message"
          rows={5}
          placeholder="Tell us about your needs..."
          className={`form-input resize-none ${errors.message ? 'border-danger' : ''}`}
          {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Please write at least 10 characters' } })}
        />
        {errors.message && <span className="form-error">{errors.message.message}</span>}
      </div>

      {status === 'error' && (
        <div className="p-3 bg-danger/10 border border-danger/30 rounded-xl text-sm text-danger" role="alert">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full justify-center py-3"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
