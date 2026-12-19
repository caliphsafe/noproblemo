import assert from 'node:assert/strict';
import test from 'node:test';
import {groupEvents} from '../lib/events.ts';

const event = (event_date, status = 'published') => ({event_date, status});
const dates = list => list.map(row => row.event_date);
const now = new Date('2026-12-19T18:00:00Z');

test('home only previews published, scheduled events, even with fewer than three', () => {
  const rows = [
    event('2026-12-17'), event('2026-12-24', 'draft'), event('2026-12-27', ' Published '),
    event('2026-12-18'), event(''), event('TBA'), event('2027-02-29'), event('2026-13-01'),
  ];
  const {preview, upcoming, past} = groupEvents(rows, now);
  assert.deepEqual(dates(preview), ['2026-12-27']);
  assert.deepEqual(preview, upcoming);
  assert.deepEqual(dates(past), ['2026-12-18', '2026-12-17']);
});

test('nearest three on home, complete schedule on Events, newest first in the archive', () => {
  const rows = ['2027-01-03', '2025-12-26', '2026-12-22', '2026-12-19', '2026-12-18', '2027-01-02'];
  const {preview, upcoming, past} = groupEvents(rows.map(day => event(day)), now);
  assert.deepEqual(dates(preview), ['2026-12-19', '2026-12-22', '2027-01-02']);
  assert.deepEqual(dates(upcoming), [...dates(preview), '2027-01-03']);
  assert.deepEqual(dates(past), ['2026-12-18', '2025-12-26']);
});

test('the last show moves at New Bedford midnight in both winter and summer', () => {
  for (const [date, midnight] of [['2026-12-19', '2026-12-20T05:00:00Z'], ['2026-07-01', '2026-07-02T04:00:00Z']]) {
    const rows = [event(date)];
    assert.deepEqual(groupEvents(rows, new Date(Date.parse(midnight) - 1)).preview, rows);
    const after = groupEvents(rows, new Date(midnight));
    assert.deepEqual(after.upcoming, []);
    assert.deepEqual(after.preview, []);
    assert.deepEqual(after.past, rows);
  }
});
