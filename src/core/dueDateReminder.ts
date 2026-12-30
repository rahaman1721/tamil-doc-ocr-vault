export type DueUrgency = 'overdue' | 'due_soon' | 'scheduled' | 'none';

export interface DueDateStatus {
  urgency: DueUrgency;
  daysRemaining: number | null;
  labelEn: string;
  labelTa: string;
}

export function evaluateDueDateStatus(dueDateIso: string | null, todayIso: string): DueDateStatus {
  if (!dueDateIso) {
    return {
      urgency: 'none',
      daysRemaining: null,
      labelEn: 'No due date',
      labelTa: 'கெடு தேதி இல்லை',
    };
  }

  const dueMs = Date.parse(`${dueDateIso}T00:00:00Z`);
  const todayMs = Date.parse(`${todayIso.slice(0, 10)}T00:00:00Z`);
  if (!Number.isFinite(dueMs) || !Number.isFinite(todayMs)) {
    return {
      urgency: 'none',
      daysRemaining: null,
      labelEn: 'Invalid due date',
      labelTa: 'தவறான தேதி',
    };
  }

  const days = Math.round((dueMs - todayMs) / 86_400_000);
  if (days < 0) {
    return {
      urgency: 'overdue',
      daysRemaining: days,
      labelEn: `Overdue by ${Math.abs(days)}d`,
      labelTa: `${Math.abs(days)} நாள் தாமதம்`,
    };
  }
  if (days <= 5) {
    return {
      urgency: 'due_soon',
      daysRemaining: days,
      labelEn: days === 0 ? 'Due Today' : `Due in ${days}d`,
      labelTa: days === 0 ? 'இன்றே கடைசி' : `${days} நாளில் கெடு`,
    };
  }
  return {
    urgency: 'scheduled',
    daysRemaining: days,
    labelEn: `${days}d remaining`,
    labelTa: `${days} நாட்கள் உள்ளன`,
  };
}
