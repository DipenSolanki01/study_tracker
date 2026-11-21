import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from '../hooks/useLocalStorage';

describe('useLocalStorage Hook', () => {
  it('should return initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
    expect(result.current[0]).toBe('initial');
  });

  it('should return initial value for objects', () => {
    const initialValue = { name: 'test', value: 42 };
    const { result } = renderHook(() => useLocalStorage('test-obj', initialValue));
    expect(result.current[0]).toEqual(initialValue);
  });

  it('should return initial value for arrays', () => {
    const initialValue = [1, 2, 3];
    const { result } = renderHook(() => useLocalStorage('test-arr', initialValue));
    expect(result.current[0]).toEqual(initialValue);
  });

  it('should update value and persist to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-update', 'initial'));

    act(() => {
      result.current[1]('updated');
    });

    expect(result.current[0]).toBe('updated');
    expect(localStorage.getItem('test-update')).toBe(JSON.stringify('updated'));
  });

  it('should update object values', () => {
    const { result } = renderHook(() =>
      useLocalStorage('test-obj-update', { count: 0 })
    );

    act(() => {
      result.current[1]({ count: 5 });
    });

    expect(result.current[0]).toEqual({ count: 5 });
    expect(JSON.parse(localStorage.getItem('test-obj-update') || '')).toEqual({
      count: 5,
    });
  });

  it('should support function updater', () => {
    const { result } = renderHook(() => useLocalStorage('test-fn', 10));

    act(() => {
      result.current[1]((prev) => prev + 5);
    });

    expect(result.current[0]).toBe(15);
  });

  it('should read existing value from localStorage', () => {
    localStorage.setItem('existing-key', JSON.stringify('stored-value'));

    const { result } = renderHook(() => useLocalStorage('existing-key', 'default'));

    expect(result.current[0]).toBe('stored-value');
  });

  it('should handle complex nested objects', () => {
    const complexValue = {
      level1: {
        topics: [
          { id: '1', name: 'Topic 1', completed: false },
          { id: '2', name: 'Topic 2', completed: true },
        ],
      },
      metadata: {
        totalTopics: 2,
        completedTopics: 1,
      },
    };

    const { result } = renderHook(() =>
      useLocalStorage('test-complex', complexValue)
    );

    expect(result.current[0]).toEqual(complexValue);

    act(() => {
      result.current[1]((prev) => ({
        ...prev,
        metadata: { ...prev.metadata, completedTopics: 2 },
      }));
    });

    expect(result.current[0].metadata.completedTopics).toBe(2);
  });

  it('should handle multiple instances with different keys', () => {
    const { result: result1 } = renderHook(() =>
      useLocalStorage('key1', 'value1')
    );
    const { result: result2 } = renderHook(() =>
      useLocalStorage('key2', 'value2')
    );

    act(() => {
      result1.current[1]('updated1');
    });

    expect(result1.current[0]).toBe('updated1');
    expect(result2.current[0]).toBe('value2');
  });

  it('should handle boolean values', () => {
    const { result } = renderHook(() => useLocalStorage('test-bool', false));

    expect(result.current[0]).toBe(false);

    act(() => {
      result.current[1](true);
    });

    expect(result.current[0]).toBe(true);
    expect(JSON.parse(localStorage.getItem('test-bool') || '')).toBe(true);
  });

  it('should handle null values', () => {
    const { result } = renderHook(() =>
      useLocalStorage<string | null>('test-null', null)
    );

    expect(result.current[0]).toBeNull();

    act(() => {
      result.current[1]('not null');
    });

    expect(result.current[0]).toBe('not null');
  });
});
