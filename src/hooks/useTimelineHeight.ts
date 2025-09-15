import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

interface UseTimelineHeightProps {
  timelineRef: RefObject<HTMLDivElement | null>;
  totalSteps: number;
}

export function useTimelineHeight({ timelineRef, totalSteps }: UseTimelineHeightProps) {
  const [lineHeight, setLineHeight] = useState<string>('0px');

  useEffect(() => {
    const calculateLineHeight = () => {
      if (!timelineRef.current) return;

      const timelineElement = timelineRef.current;
      const stepElements = timelineElement.querySelectorAll('[data-timeline-step]');
      
      if (stepElements.length === 0) return;

      // Pega o último elemento da timeline
      const lastStep = stepElements[stepElements.length - 1] as HTMLElement;
      const lastStepRect = lastStep.getBoundingClientRect();
      const timelineRect = timelineElement.getBoundingClientRect();
      
      // Calcula a posição relativa do último checkpoint
      const lastStepPosition = lastStepRect.top - timelineRect.top;
      
      // Adiciona metade da altura do checkpoint para centralizar
      const checkpointRadius = 31; // 62px / 2
      const finalHeight = lastStepPosition + checkpointRadius;
      
      setLineHeight(`${finalHeight}px`);
    };

    // Calcula inicialmente
    calculateLineHeight();

    // Recalcula quando a janela é redimensionada
    const handleResize = () => {
      requestAnimationFrame(calculateLineHeight);
    };

    window.addEventListener('resize', handleResize);
    
    // Observer para mudanças no DOM
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(calculateLineHeight);
    });

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [timelineRef, totalSteps]);

  return lineHeight;
}