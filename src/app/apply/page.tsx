'use client';

import { useEffect, useState } from 'react';
import { CommunityUpdates } from '@/components/community-updates';
import { PageShell } from '@/components/page-shell';
import { ApplicationForm } from '@/components/application-form';
import { Clock, XCircle, Camera, MessageCircle, ArrowUpRight } from 'lucide-react';

/**
 * Application deadline: September 29, 2026, 4:00 PM IST (UTC+5:30).
 * After this time, the form is replaced by a "closed" screen with
 * follow links for WhatsApp and Instagram.
 */
const DEADLINE_UTC = new Date('2026-09-29T10:30:00Z'); // 4:00 PM IST = 10:30 UTC

function isPastDeadline() {
  return new Date() >= DEADLINE_UTC;
}

export default function Apply() {
  const [closed, setClosed] = useState<boolean | null>(null);

  useEffect(() => {
    // Check immediately on mount
    if (isPastDeadline()) {
      setClosed(true);
      return;
    }
    setClosed(false);

    // Set a timer to auto-close when the deadline arrives
    const msUntilDeadline = DEADLINE_UTC.getTime() - Date.now();
    if (msUntilDeadline > 0) {
      const timer = setTimeout(() => setClosed(true), msUntilDeadline);
      return () => clearTimeout(timer);
    }
  }, []);

  // While hydrating, show nothing to avoid flash
  if (closed === null) {
    return (
      <PageShell>
        <div style={{ minHeight: '60vh' }} />
      </PageShell>
    );
  }

  if (closed) {
    return (
      <PageShell>
        <div className="closed-wrapper">
          <div className="closed-card">
            <div className="closed-icon-ring">
              <XCircle size={42} strokeWidth={1.5} />
            </div>
            <h1 className="closed-heading">Application Closed</h1>
            <div className="closed-time-badge">
              <Clock size={14} />
              <span>Closed on 29 Sep 2026 at 4:00 PM IST</span>
            </div>
            <p className="closed-body">
              The application window for AI Nexus has ended. Thank you for your interest!
              Follow us on our official channels to stay updated on future openings, events,
              and announcements.
            </p>

            <div className="closed-follow-section">
              <span className="closed-follow-label">FOLLOW US</span>
              <div className="closed-follow-buttons">
                <a
                  href="https://www.instagram.com/ai_nexus_pu?stkn=MTQ0cTVkaWp3ajhmNQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="follow-btn follow-btn-insta"
                >
                  <Camera size={20} />
                  <span>Follow on Instagram</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://whatsapp.com/channel/0029Vb8QZKqKwqSRrNknYi0u"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="follow-btn follow-btn-wa"
                >
                  <MessageCircle size={20} />
                  <span>Join WhatsApp Channel</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <CommunityUpdates />
      <div className="form-layout">
        <aside className="form-aside">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>
            BRING YOUR<br />CURIOSITY.<br />
            <span>FIND YOUR<br />COMMUNITY.</span>
          </h2>
          <p>
            You don&apos;t need to be an expert. You just need to want to explore. Tell us
            a little about yourself.
          </p>
          <ol>
            <li>Send your application</li>
            <li>Meet us in round one</li>
            <li>Explore your fit in round two</li>
            <li>Start building with your people</li>
          </ol>
          <p>
            For students of Parul University.<br />Use your university email to apply.
          </p>
        </aside>
        <ApplicationForm />
      </div>
    </PageShell>
  );
}
