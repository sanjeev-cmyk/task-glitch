import { describe, it, expect } from 'vitest';
import { computeROI, computeAverageROI, sortTasks } from '@/utils/logic';
import type { Task, DerivedTask } from '@/types';

function makeTask(overrides: Partial<Task> = {}): Task {
  const base: Task = {
    id: 't-1',
    title: 'Base',
    revenue: 100,
    timeTaken: 10,
    priority: 'Medium',
    status: 'Todo',
    notes: '',
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    completedAt: undefined,
  };
  return { ...base, ...overrides };
}

function withDerived(task: Task, roi: number | null, priorityWeight: 3 | 2 | 1): DerivedTask {
  return {
    ...task,
    roi,
    priorityWeight,
  };
}

describe('computeROI', () => {
  it('returns correct ROI for valid revenue and time', () => {
    expect(computeROI(200, 10)).toBe(20);
  });

  it('returns null when timeTaken is zero', () => {
    expect(computeROI(100, 0)).toBeNull();
  });

  it('returns null when timeTaken is negative', () => {
    expect(computeROI(100, -5)).toBeNull();
  });

  it('returns null for non-finite inputs', () => {
    expect(computeROI(NaN, 10)).toBeNull();
    expect(computeROI(100, NaN)).toBeNull();
    expect(computeROI(Infinity, 10)).toBeNull();
  });
});

describe('computeAverageROI', () => {
  it('returns 0 for empty list', () => {
    expect(computeAverageROI([])).toBe(0);
  });

  it('averages only valid ROI values and ignores invalid ones', () => {
    const tasks: Task[] = [
      makeTask({ id: 'a', revenue: 100, timeTaken: 10 }), // roi 10
      makeTask({ id: 'b', revenue: 50, timeTaken: 5 }),   // roi 10
      makeTask({ id: 'c', revenue: 100, timeTaken: 0 }),  // invalid
    ];
    expect(computeAverageROI(tasks)).toBe(10);
  });
});

describe('sortTasks', () => {
  it('sorts by ROI descending, then priority weight, then title/createdAt/id deterministically', () => {
    const t1 = makeTask({ id: '1', title: 'Alpha', revenue: 100, timeTaken: 10, priority: 'Medium' }); // roi 10, weight 2
    const t2 = makeTask({ id: '2', title: 'Bravo', revenue: 200, timeTaken: 10, priority: 'High' });   // roi 20, weight 3
    const t3 = makeTask({ id: '3', title: 'Alpha', revenue: 100, timeTaken: 10, priority: 'High' });   // roi 10, weight 3

    const d1 = withDerived(t1, computeROI(t1.revenue, t1.timeTaken), 2);
    const d2 = withDerived(t2, computeROI(t2.revenue, t2.timeTaken), 3);
    const d3 = withDerived(t3, computeROI(t3.revenue, t3.timeTaken), 3);

    const sorted1 = sortTasks([d1, d2, d3]);
    const order1 = sorted1.map(t => t.id);

    const sorted2 = sortTasks([d3, d1, d2]);
    const order2 = sorted2.map(t => t.id);

    expect(order1).toEqual(order2);
    // Highest ROI first, then higher priority weight, then by title/id
    expect(order1[0]).toBe('2');
  });

  it('places tasks with null ROI after tasks with numeric ROI', () => {
    const tValid = makeTask({ id: 'valid', revenue: 100, timeTaken: 10 }); // roi 10
    const tNull = makeTask({ id: 'null', revenue: 100, timeTaken: 0 });    // roi null

    const dValid = withDerived(tValid, computeROI(tValid.revenue, tValid.timeTaken), 2);
    const dNull = withDerived(tNull, computeROI(tNull.revenue, tNull.timeTaken), 2);

    const sorted = sortTasks([dNull, dValid]);
    expect(sorted[0].id).toBe('valid');
    expect(sorted[1].id).toBe('null');
  });
});
