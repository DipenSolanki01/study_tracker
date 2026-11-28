import { describe, it, expect } from 'vitest';
import { lpicLevels } from '../data/lpicTopics';

describe('LPIC Topics Data', () => {
  it('should have 3 levels defined', () => {
    expect(lpicLevels).toHaveLength(3);
  });

  it('should have correct level IDs', () => {
    const levelIds = lpicLevels.map((l) => l.id);
    expect(levelIds).toEqual(['lpic1', 'lpic2', 'lpic3']);
  });

  it('should have correct level names', () => {
    expect(lpicLevels[0].name).toBe('LPIC Level 1');
    expect(lpicLevels[1].name).toBe('LPIC Level 2');
    expect(lpicLevels[2].name).toBe('LPIC Level 3');
  });

  it('should have topics for each level', () => {
    lpicLevels.forEach((level) => {
      expect(level.topics.length).toBeGreaterThan(0);
    });
  });

  it('LPIC Level 1 should have topics for both exams (101 and 102)', () => {
    const level1 = lpicLevels.find((l) => l.id === 'lpic1')!;
    const exam101Topics = level1.topics.filter((t) => t.id.startsWith('101-'));
    const exam102Topics = level1.topics.filter((t) => t.id.startsWith('102-'));

    expect(exam101Topics.length).toBeGreaterThan(0);
    expect(exam102Topics.length).toBeGreaterThan(0);
  });

  it('LPIC Level 2 should have topics for both exams (201 and 202)', () => {
    const level2 = lpicLevels.find((l) => l.id === 'lpic2')!;
    const exam201Topics = level2.topics.filter((t) => t.id.startsWith('201-'));
    const exam202Topics = level2.topics.filter((t) => t.id.startsWith('202-'));

    expect(exam201Topics.length).toBeGreaterThan(0);
    expect(exam202Topics.length).toBeGreaterThan(0);
  });

  it('LPIC Level 3 should have topics for specialization exams', () => {
    const level3 = lpicLevels.find((l) => l.id === 'lpic3')!;
    const exam300Topics = level3.topics.filter((t) => t.id.startsWith('300-'));
    const exam303Topics = level3.topics.filter((t) => t.id.startsWith('303-'));
    const exam304Topics = level3.topics.filter((t) => t.id.startsWith('304-'));

    expect(exam300Topics.length).toBeGreaterThan(0);
    expect(exam303Topics.length).toBeGreaterThan(0);
    expect(exam304Topics.length).toBeGreaterThan(0);
  });

  it('all topics should have required properties', () => {
    lpicLevels.forEach((level) => {
      level.topics.forEach((topic) => {
        expect(topic).toHaveProperty('id');
        expect(topic).toHaveProperty('name');
        expect(topic).toHaveProperty('description');
        expect(topic).toHaveProperty('completed');
        expect(topic).toHaveProperty('notes');
        expect(topic).toHaveProperty('lastStudied');
        expect(topic).toHaveProperty('studyTime');
      });
    });
  });

  it('all topics should start as not completed', () => {
    lpicLevels.forEach((level) => {
      level.topics.forEach((topic) => {
        expect(topic.completed).toBe(false);
      });
    });
  });

  it('all topics should start with 0 study time', () => {
    lpicLevels.forEach((level) => {
      level.topics.forEach((topic) => {
        expect(topic.studyTime).toBe(0);
      });
    });
  });

  it('all topics should start with null lastStudied', () => {
    lpicLevels.forEach((level) => {
      level.topics.forEach((topic) => {
        expect(topic.lastStudied).toBeNull();
      });
    });
  });

  it('all topics should start with empty notes', () => {
    lpicLevels.forEach((level) => {
      level.topics.forEach((topic) => {
        expect(topic.notes).toBe('');
      });
    });
  });

  it('topic IDs should be unique within each level', () => {
    lpicLevels.forEach((level) => {
      const ids = level.topics.map((t) => t.id);
      const uniqueIds = new Set(ids);
      expect(ids.length).toBe(uniqueIds.size);
    });
  });

  it('each level should have an exam code', () => {
    lpicLevels.forEach((level) => {
      expect(level.examCode).toBeTruthy();
      expect(typeof level.examCode).toBe('string');
    });
  });
});
