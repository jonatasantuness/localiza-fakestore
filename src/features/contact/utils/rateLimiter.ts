const RATE_LIMIT_KEY = "contact_form_submissions";
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hora
const MAX_SUBMISSIONS = 3;

interface SubmissionRecord {
  count: number;
  firstSubmission: number;
  lastSubmission: number;
}

export const rateLimiter = {
  canSubmit(): boolean {
    try {
      const stored = localStorage.getItem(RATE_LIMIT_KEY);
      if (!stored) return true;

      const record: SubmissionRecord = JSON.parse(stored);
      const now = Date.now();

      // Reset se passou da janela de tempo
      if (now - record.firstSubmission > RATE_LIMIT_WINDOW) {
        localStorage.removeItem(RATE_LIMIT_KEY);
        return true;
      }

      return record.count < MAX_SUBMISSIONS;
    } catch {
      return true;
    }
  },

  recordSubmission(): void {
    try {
      const stored = localStorage.getItem(RATE_LIMIT_KEY);
      const now = Date.now();

      if (!stored) {
        const record: SubmissionRecord = {
          count: 1,
          firstSubmission: now,
          lastSubmission: now,
        };
        localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(record));
        return;
      }

      const record: SubmissionRecord = JSON.parse(stored);
      record.count += 1;
      record.lastSubmission = now;

      localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(record));
    } catch {
      // Silently fail if localStorage is not available
    }
  },

  getRemainingTime(): number {
    try {
      const stored = localStorage.getItem(RATE_LIMIT_KEY);
      if (!stored) return 0;

      const record: SubmissionRecord = JSON.parse(stored);
      const elapsed = Date.now() - record.firstSubmission;
      return Math.max(0, RATE_LIMIT_WINDOW - elapsed);
    } catch {
      return 0;
    }
  },

  getRemainingSubmissions(): number {
    try {
      const stored = localStorage.getItem(RATE_LIMIT_KEY);
      if (!stored) return MAX_SUBMISSIONS;

      const record: SubmissionRecord = JSON.parse(stored);
      return Math.max(0, MAX_SUBMISSIONS - record.count);
    } catch {
      return MAX_SUBMISSIONS;
    }
  },
};
