import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { evaluateDueDateStatus } from '../src/core/dueDateReminder.ts';

describe('Bill Due-Date Reminder Evaluator', () => {
  it('classifies overdue, due_soon (<=5 days), and scheduled receipts accurately', () => {
    assert.equal(evaluateDueDateStatus('2026-12-28', '2026-12-30').urgency, 'overdue');
    assert.equal(evaluateDueDateStatus('2027-01-02', '2026-12-30').urgency, 'due_soon');
    assert.equal(evaluateDueDateStatus('2027-01-20', '2026-12-30').urgency, 'scheduled');
    assert.equal(evaluateDueDateStatus(null, '2026-12-30').urgency, 'none');
  });
});
