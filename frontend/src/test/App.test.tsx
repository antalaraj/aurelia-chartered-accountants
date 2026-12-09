import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../App';

describe('Aurelia & Co. Application Interactions', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('Offline in unit test')))
    );
  });

  it('renders hero, practice areas, and opens practice detail sheet', async () => {
    render(<App />);
    expect(screen.getByText(/Precision in Assurance\./i)).toBeInTheDocument();

    const auditCard = await screen.findByRole('button', {
      name: /01 \/\/ AUDIT & ASSURANCE/i,
    });
    fireEvent.click(auditCard);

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

  it('opens Client Workspace modal, toggles checklist, and validates consultation form', async () => {
    render(<App />);
    const workspaceBtn = screen.getByRole('button', { name: /Client Workspace/i });
    fireEvent.click(workspaceBtn);

    expect(
      await screen.findByRole('dialog', { name: /Client Workspace Demonstration Portal/i })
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
      target: { value: 'arjun@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit Demo Request/i }));

    expect(
      await screen.findByText(/Demonstration Consultation Request Recorded/i)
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
