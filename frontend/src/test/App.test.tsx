import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../App';

describe('Aurelia & Co. Corporate Website Interactions', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('Automated delivery service unavailable')))
    );
  });

  it('renders editorial hero, About Us, Values, Industries, and hides unverified partner names', async () => {
    render(<App />);
    expect(screen.getByText(/Financial Clarity\./i)).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: /Architectural financial ledger and precision assurance geometric illustration/i,
      })
    ).toBeInTheDocument();
    expect(screen.queryByText(/EST\. 2004/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /About Aurelia & Co\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: /Geometric governance blueprint representing assurance, taxation, advisory and partner oversight/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Vision, Mission & Core Values/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Sector & Regulatory Context/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: /Connected sector ecosystem mapping regulatory focus areas/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: /Practice enquiry routing and partner engagement assessment pathway/i,
      })
    ).toBeInTheDocument();

    // Ensure unverified fictional partner profiles and unconfirmed city offices are hidden
    expect(screen.queryByText(/Ananya Deshpande/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Mumbai, Maharashtra/i)).not.toBeInTheDocument();

    // Interactive Core Value switch
    fireEvent.click(screen.getByRole('button', { name: /Professional Competence/i }));
    expect(screen.getByText(/PRACTICE PRINCIPLE · 03/i)).toBeInTheDocument();
    expect(screen.queryByText(/Meridian Precision Components/i)).not.toBeInTheDocument();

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

  it('excludes unverified deadlines from confirmed calendar and filters provisional schedule', async () => {
    render(<App />);
    expect(
      await screen.findByText(/No Confirmed Deadlines Published Currently/i)
    ).toBeInTheDocument();

    const provisionalTab = screen.getByRole('tab', {
      name: /Provisional Schedule — Pending CA Review/i,
    });
    fireEvent.click(provisionalTab);

    const tdsTab = await screen.findByRole('tab', { name: 'TDS' });
    fireEvent.click(tdsTab);

    const complianceSection = document.getElementById('compliance');
    expect(complianceSection).not.toBeNull();
    await waitFor(() => {
      expect(
        within(complianceSection!).getAllByText(/TDS \/ TCS Monthly Tax Deposit/i).length
      ).toBeGreaterThan(0);
      expect(within(complianceSection!).queryByText(/GSTR-1/i)).not.toBeInTheDocument();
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

  it('shows honest error if contact delivery service is unavailable without claiming delivery', async () => {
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

  it('opens Client Workspace readiness preview, toggles checklist, and reports honest consultation failure when unconfigured', async () => {
    render(<App />);
    const workspaceBtn = screen.getByRole('button', { name: /Client Workspace/i });
    fireEvent.click(workspaceBtn);

    const modal = await screen.findByRole('dialog', { name: /Client Workspace Portal/i });
    expect(modal).toBeInTheDocument();
    expect(within(modal).getByText(/Unauthenticated Workflow Preview/i)).toBeInTheDocument();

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

    expect(await within(modal).findByRole('alert')).toBeInTheDocument();
    expect(within(modal).queryByText(/Consultation Request Delivered/i)).not.toBeInTheDocument();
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

    expect(within(dialog).getByText(/Corporate Compliance & FEMA/i)).toBeInTheDocument();
  });
});
