import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../App';

describe('Aurelia & Co. Corporate Website Interactions', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('Service unreachable in unit test')))
    );
  });

  it('renders editorial hero, About Us, Values, Industries, and opens practice detail sheet', async () => {
    render(<App />);
    expect(screen.getByText(/Financial Clarity\./i)).toBeInTheDocument();
    expect(screen.getByText(/An Established Practice\. A Disciplined Approach\./i)).toBeInTheDocument();
    expect(screen.getByText(/Vision, Mission & Core Values/i)).toBeInTheDocument();
    expect(screen.getByText(/Industry Experience & Business Understanding/i)).toBeInTheDocument();

    const auditBtn = await screen.findByRole('button', {
      name: /View Audit & Assurance scope and deliverables/i,
    });
    fireEvent.click(auditBtn);

    const sheet = await screen.findByRole('dialog', {
      name: /Audit & Assurance Practice Sheet/i,
    });
    expect(sheet).toBeInTheDocument();
    expect(within(sheet).getByText(/02\. Scope of Work/i)).toBeInTheDocument();
  });

  it('filters compliance calendar by category', async () => {
    render(<App />);
    const tdsTab = await screen.findByRole('tab', { name: 'TDS' });
    fireEvent.click(tdsTab);

    await waitFor(() => {
      expect(
        screen.getAllByText(/TDS \/ TCS Monthly Challan Deposit/i).length
      ).toBeGreaterThan(0);
      expect(screen.queryByText(/Form MGT-7/i)).not.toBeInTheDocument();
    });
  });

  it('toggles FAQ accordion items accessibly', () => {
    render(<App />);
    const faqButton = screen.getByRole('button', {
      name: /What is the difference between statutory audit and internal audit\?/i,
    });
    expect(faqButton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(faqButton);
    expect(faqButton).toHaveAttribute('aria-expanded', 'true');
  });

  it('shows honest error if contact backend is unreachable without claiming delivery', async () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/^Name \*/i), {
      target: { value: 'Meera Nair' },
    });
    fireEvent.change(screen.getByLabelText(/^Email \*/i), {
      target: { value: 'meera@company.in' },
    });
    fireEvent.change(screen.getByLabelText(/^Contact Number \*/i), {
      target: { value: '+91 98200 11111' },
    });
    fireEvent.change(screen.getByLabelText(/^Message \*/i), {
      target: { value: 'Enquiring regarding statutory audit requirements for FY 2026-27.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit Enquiry/i }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText(/Thank You for Reaching Out/i)).not.toBeInTheDocument();
  });

  it('opens Client Workspace modal, toggles checklist, and validates consultation form', async () => {
    render(<App />);
    const workspaceBtn = screen.getByRole('button', { name: /Client Workspace/i });
    fireEvent.click(workspaceBtn);

    expect(
      await screen.findByRole('dialog', { name: /Client Workspace Portal/i })
    ).toBeInTheDocument();

    const checklistTab = screen.getByRole('tab', { name: /Document Checklist/i });
    fireEvent.click(checklistTab);

    const toggleBtn = await screen.findByRole('button', {
      name: /Toggle completion for Bank Statements/i,
    });
    fireEvent.click(toggleBtn);

    const consultTab = screen.getByRole('tab', { name: /Consultation Scheduler/i });
    fireEvent.click(consultTab);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Arjun Patel' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'arjun@company.in' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit Consultation Request/i }));

    expect(
      await screen.findByText(/Consultation Request Recorded/i)
    ).toBeInTheDocument();
  });

  it('opens global search modal and filters results', async () => {
    render(<App />);
    const searchBtn = screen.getByRole('button', { name: /Open global search/i });
    fireEvent.click(searchBtn);

    const dialog = await screen.findByRole('dialog', {
      name: /Global Knowledge and Compliance Search/i,
    });
    const input = within(dialog).getByPlaceholderText(/Search practice areas/i);
    fireEvent.change(input, { target: { value: 'FEMA' } });

    expect(within(dialog).getByText(/Corporate & FEMA/i)).toBeInTheDocument();
  });
});
