import { describe, expect, it } from 'vitest';
import { getApplicationResumeUrl } from './applicationService';

describe('getApplicationResumeUrl', () => {
  it('resolves a relative resume URL against the API base URL', () => {
    expect(getApplicationResumeUrl({ resumeUrl: 'uploads/resume.pdf' })).toBe(
      'https://job-application-backend-t7ay.onrender.com/uploads/resume.pdf',
    );
  });

  it('supports the legacy resume object shape', () => {
    expect(getApplicationResumeUrl({ resume_url: { url: 'https://files.example/resume.pdf' } })).toBe(
      'https://files.example/resume.pdf',
    );
  });

  it('returns null when no usable resume URL is available', () => {
    expect(getApplicationResumeUrl({})).toBeNull();
    expect(getApplicationResumeUrl({ resumeUrl: '  ' })).toBeNull();
  });
});
