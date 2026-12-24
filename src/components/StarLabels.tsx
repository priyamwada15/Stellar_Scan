import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Constellation, Star } from '../types';
import { layoutLabels } from '../labelLayout';

/** Star names for a constellation chart. Render inside the chart's positioned box. */
export const StarLabels: React.FC<{
  stars: Star[];
  connections: Constellation['connections'];
  radiusOf: (star: Star) => number;
  onSelect?: (index: number) => void;
}> = ({ stars, connections, radiusOf, onSelect }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Layout size, so the export card's 3D tilt doesn't affect it.
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const boxes = useMemo(
    () => layoutLabels(stars, connections, size.w, size.h, radiusOf),
    [stars, connections, size.w, size.h, radiusOf],
  );

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none">
      {boxes.map((box, i) =>
        box ? (
          <span
            key={i}
            onClick={
              onSelect &&
              ((e) => {
                e.stopPropagation();
                onSelect(i);
              })
            }
            className={`absolute text-label font-mono leading-none whitespace-nowrap flex items-center justify-center ${
              onSelect ? 'pointer-events-auto cursor-pointer' : ''
            }`}
            style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
          >
            {stars[i].name}
          </span>
        ) : null,
      )}
    </div>
  );
};
