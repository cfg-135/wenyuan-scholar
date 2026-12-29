import { describe, it, expect } from 'vitest';
import { computeDDL } from './ddlEngine';
import { generateICSContent } from './icsExporter';
import { buildReversePrepPlan } from './prepPlanner';
import { buildRouteHash, parseRouteHash } from './deepLink';
import { ALL_COMPETITIONS } from '../data/competitions';
import { ALL_JOURNALS } from '../data/journals';
import { ALL_CONFERENCES } from '../data/conferences';
import { MAJORS, searchMajorsByQuery } from '../data/majors';
import { MAJOR_ROADMAPS } from '../data/roadmaps';
import {
  OFFICIAL_OBSERVATION_34,
  OFFICIAL_WHITELIST_84,
} from '../data/officialDirectory';

describe('DDL Countdown Engine', () => {
  const fixedNow = new Date(2026, 11, 29, 12, 0, 0); // 2026-12-29 12:00:00

  it('classifies deadlines within 14 days as urgent', () => {
    const info = computeDDL('2027-01-10', fixedNow);
    expect(info.status).toBe('urgent');
    expect(info.daysLeft).toBe(12);
    expect(info.rolledOver).toBe(false);
  });

  it('classifies deadlines between 15 and 45 days as upcoming', () => {
    const info = computeDDL('2027-01-25', fixedNow);
    expect(info.status).toBe('upcoming');
    expect(info.daysLeft).toBe(27);
  });

  it('classifies deadlines > 45 days as open', () => {
    const info = computeDDL('2027-05-20', fixedNow);
    expect(info.status).toBe('open');
    expect(info.daysLeft).toBeGreaterThan(100);
  });

  it('rolls over past deadlines to next year when allowAnnualRollover is true', () => {
    const info = computeDDL('2026-06-15', fixedNow, true);
    expect(info.rolledOver).toBe(true);
    expect(info.effectiveDateStr).toBe('2027-06-15');
    expect(info.daysLeft).toBeGreaterThan(150);
  });

  it('marks past deadlines as passed when allowAnnualRollover is false', () => {
    const info = computeDDL('2026-06-15', fixedNow, false);
    expect(info.status).toBe('passed');
    expect(info.daysLeft).toBe(0);
  });
});

describe('ICS Calendar Exporter', () => {
  it('generates valid RFC 5545 calendar output with VALARM blocks', () => {
    const ics = generateICSContent([
      {
        uid: 'test-comp-1',
        title: '“纺织之光”创新大赛报名截止',
        dateStr: '2027-05-15',
        description: '中国纺织服装行业最高规格赛事',
        url: 'http://www.fzzg.org.cn/',
      },
    ]);

    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('END:VCALENDAR');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270515');
    expect(ics).toContain('DTEND;VALUE=DATE:20270516');
    expect(ics).toContain('TRIGGER:-P7D');
    expect(ics).toContain('TRIGGER:-P1D');
  });
});

describe('Academic Dataset Integrity', () => {
  const validMajorIds = new Set(MAJORS.map((m) => m.id));

  it('contains rich competition coverage (70+ items) with unique IDs and valid majors', () => {
    expect(ALL_COMPETITIONS.length).toBeGreaterThanOrEqual(70);
    const ids = new Set<string>();
    for (const c of ALL_COMPETITIONS) {
      expect(ids.has(c.id)).toBe(false);
      ids.add(c.id);
      expect(c.url).toMatch(/^https?:\/\//);
      expect(c.majors.length).toBeGreaterThan(0);
      for (const m of c.majors) {
        expect(validMajorIds.has(m)).toBe(true);
      }
      expect(c.typicalMonths.length).toBeGreaterThan(0);
    }
  });

  it('covers Textile Engineering deeply (12+ dedicated/cross competitions)', () => {
    const textileComps = ALL_COMPETITIONS.filter((c) => c.majors.includes('textile'));
    expect(textileComps.length).toBeGreaterThanOrEqual(15);
  });

  it('contains 30+ journals with clear free/paid APC annotations', () => {
    expect(ALL_JOURNALS.length).toBeGreaterThanOrEqual(30);
    const freeJournals = ALL_JOURNALS.filter((j) => j.isFree);
    expect(freeJournals.length).toBeGreaterThanOrEqual(18);
    const ids = new Set<string>();
    for (const j of ALL_JOURNALS) {
      expect(ids.has(j.id)).toBe(false);
      ids.add(j.id);
      expect(j.apcNote.length).toBeGreaterThan(10);
      expect(j.url).toMatch(/^https?:\/\//);
    }
  });

  it('contains 22+ academic conferences with unique IDs and valid deadlines', () => {
    expect(ALL_CONFERENCES.length).toBeGreaterThanOrEqual(22);
    const ids = new Set<string>();
    for (const conf of ALL_CONFERENCES) {
      expect(ids.has(conf.id)).toBe(false);
      ids.add(conf.id);
      expect(conf.paperDeadline).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('provides complete roadmaps for all 6 major tracks', () => {
    for (const m of MAJORS) {
      expect(MAJOR_ROADMAPS[m.id]).toBeDefined();
      expect(MAJOR_ROADMAPS[m.id].stages.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('matches 50+ undergraduate major aliases accurately and returns empty array for unmapped majors', () => {
    expect(searchMajorsByQuery('轻化工程')[0]?.major.id).toBe('textile');
    expect(searchMajorsByQuery('非织造')[0]?.major.id).toBe('textile');
    expect(searchMajorsByQuery('人工智能')[0]?.major.id).toBe('cs');
    expect(searchMajorsByQuery('高分子')[0]?.major.id).toBe('chem_mat');
    expect(searchMajorsByQuery('无人机')[0]?.major.id).toBe('aero');
    expect(searchMajorsByQuery('微电子')[0]?.major.id).toBe('ee_me');
    expect(searchMajorsByQuery('临床医学')).toHaveLength(0);
  });

  it('provides full 84 whitelist + 34 observation official directory entries with valid competition links', () => {
    expect(OFFICIAL_WHITELIST_84).toHaveLength(84);
    expect(OFFICIAL_OBSERVATION_34).toHaveLength(34);
    const compIds = new Set(ALL_COMPETITIONS.map((c) => c.id));
    for (const entry of [...OFFICIAL_WHITELIST_84, ...OFFICIAL_OBSERVATION_34]) {
      if (entry.matchedCompetitionId) {
        expect(compIds.has(entry.matchedCompetitionId)).toBe(true);
      }
    }
  });

  it('builds an accurate 5-stage reverse preparation timeline from a custom submission deadline', () => {
    const fixedNow = new Date(2026, 11, 29, 12, 0, 0);
    const stages = buildReversePrepPlan('2027-05-15', fixedNow);
    expect(stages).toHaveLength(5);
    expect(stages[0].weeksBefore).toBe(12);
    expect(stages[0].targetDateStr).toBe('2027-02-20');
    expect(stages[4].weeksBefore).toBe(0);
    expect(stages[4].targetDateStr).toBe('2027-05-15');
    expect(stages.every((s) => !s.isPast)).toBe(true);
  });

  it('parses and builds deep-link Hash URLs accurately for majors, competitions, and sections', () => {
    expect(parseRouteHash('#/major/textile?comp=tex-zhiguang')).toEqual({
      majorId: 'textile',
      compId: 'tex-zhiguang',
      section: null,
    });
    expect(parseRouteHash('#/major/cs?section=journals')).toEqual({
      majorId: 'cs',
      compId: null,
      section: 'journals',
    });
    expect(parseRouteHash('#/?comp=gen-cniic')).toEqual({
      majorId: null,
      compId: 'gen-cniic',
      section: null,
    });
    expect(
      buildRouteHash({ majorId: 'textile', compId: 'tex-zhiguang' })
    ).toBe('#/major/textile?comp=tex-zhiguang');
    expect(buildRouteHash({ majorId: null })).toBe('#/');
  });
});
