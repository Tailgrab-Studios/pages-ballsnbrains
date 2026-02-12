import { render, screen, act, fireEvent } from '@testing-library/react';
import { OptimizedVideo } from './OptimizedVideo';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('OptimizedVideo', () => {
  const mockSources = [
    { src: 'video.webm', type: 'video/webm' },
    { src: 'video.mp4', type: 'video/mp4' },
  ];

  beforeEach(() => {
    // Mock IntersectionObserver
    const mockObserve = vi.fn();
    const mockUnobserve = vi.fn();
    const mockDisconnect = vi.fn();
    
    window.IntersectionObserver = vi.fn().mockImplementation(function(this: any) {
      this.observe = mockObserve;
      this.unobserve = mockUnobserve;
      this.disconnect = mockDisconnect;
      return this;
    }) as any;
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state initially', () => {
    render(<OptimizedVideo sources={mockSources} />);
    const videoElement = screen.getByLabelText('Video content');
    expect(videoElement).toBeInTheDocument();
    // Initially opacity should be 0 or hidden, but the element exists
    expect(videoElement).toHaveClass('opacity-0');
  });

  it('loads video when intersecting', () => {
    let capturedCallback: (entries: any[]) => void = () => {};
    
    window.IntersectionObserver = vi.fn().mockImplementation(function(this: any, cb) {
      capturedCallback = cb;
      this.observe = vi.fn();
      this.unobserve = vi.fn();
      this.disconnect = vi.fn();
      return this;
    }) as any;

    render(<OptimizedVideo sources={mockSources} />);

    // Trigger intersection
    act(() => {
      capturedCallback([{ isIntersecting: true, target: screen.getByLabelText('Video content') }]);
    });

    // Check if sources are rendered inside video
    const video = screen.getByLabelText('Video content');
    // Using querySelectorAll to find sources
    const sources = video.querySelectorAll('source');
    expect(sources).toHaveLength(2);
    expect(sources[0]).toHaveAttribute('src', 'video.webm');
  });

  it('has correct video attributes', () => {
    render(<OptimizedVideo sources={mockSources} />);
    const video = screen.getByLabelText('Video content') as HTMLVideoElement;
    
    // Check properties for boolean attributes
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.autoplay).toBe(true);
    
    // playsinline is special in React/DOM
    expect(video).toHaveAttribute('playsinline');
  });

  it('shows loaded state after loadeddata event', () => {
    // Force load first
    let capturedCallback: (entries: any[]) => void = () => {};
    window.IntersectionObserver = vi.fn().mockImplementation(function(this: any, cb) {
      capturedCallback = cb;
      this.observe = vi.fn();
      this.unobserve = vi.fn();
      this.disconnect = vi.fn();
      return this;
    }) as any;

    render(<OptimizedVideo sources={mockSources} />);

    act(() => {
      capturedCallback([{ isIntersecting: true, target: screen.getByLabelText('Video content') }]);
    });

    const video = screen.getByLabelText('Video content');
    
    // Simulate loadeddata
    fireEvent(video, new Event('loadeddata'));

    expect(video).toHaveClass('opacity-100');
  });
});
