import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';

afterEach(cleanup);
import { ListeningRoom } from '@/components/entry/ListeningRoom';
import type { Media } from '@/lib/types';

const yt = (id: string, title: string): Media => ({ id, kind: 'video_embed', url: `https://www.youtube.com/watch?v=${id}`, title, permission: 'embed_only', embedProvider: 'youtube', embedId: id, isIllustration: false, creator: 'Artist' });

describe('ListeningRoom', () => {
  it('renders nothing when there is no playable media (no fake controls)', () => {
    const { container } = render(<ListeningRoom items={[{ ...yt('a', 'x'), kind: 'image' }]} />);
    expect(container.innerHTML).toBe('');
  });
  it('does not load YouTube until the visitor presses play, then uses the privacy-enhanced domain', () => {
    render(<ListeningRoom items={[yt('abc123', 'Song one'), yt('def456', 'Song two')]} />);
    expect(document.querySelector('iframe')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /play from youtube/i }));
    const iframe = document.querySelector('iframe')!;
    expect(iframe.src).toContain('youtube-nocookie.com/embed/abc123');
  });
  it('switches tracks from the playlist', () => {
    render(<ListeningRoom items={[yt('abc123', 'Song one'), yt('def456', 'Song two')]} />);
    fireEvent.click(screen.getByRole('button', { name: /song two/i }));
    expect(screen.getAllByText('Song two').length).toBeGreaterThan(1);
  });
});
