import { act, renderHook } from '@testing-library/react';

import { usePlaneePacks } from './use-planee-packs';

describe('usePlaneePacks', () => {
  it('should expose content and default selected pack', () => {
    const { result } = renderHook(() => usePlaneePacks());

    expect(result.current.content.packs.title).toContain('Elegi');
    expect(result.current.selectedPackId).toBe('experiencia');
  });

  it('should update selected pack', () => {
    const { result } = renderHook(() => usePlaneePacks());

    act(() => {
      result.current.selectPack('signature');
    });

    expect(result.current.selectedPackId).toBe('signature');
  });
});
