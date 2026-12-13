import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RegisterForm } from '../src/pages/Register';

describe('Register form', () => {
  it('shows validation errors on submit', () => {
    render(<RegisterForm />);
    fireEvent.click(screen.getByRole('button', { name: /create reader profile/i }));
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email.')).toBeInTheDocument();
  });
  it('submits valid profile data without passing the password', () => {
    const onSuccess = vi.fn();
    render(<RegisterForm onSuccess={onSuccess} />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Madhav' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'reader@example.com' } });
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'reading123' } });
    fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: 'reading123' } });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /create reader profile/i }));
    expect(onSuccess).toHaveBeenCalledWith({ name: 'Madhav', email: 'reader@example.com' });
  });
});
