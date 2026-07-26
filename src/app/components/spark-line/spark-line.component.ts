import { Component, Input, computed, input } from '@angular/core';

@Component({
  selector: 'gmd-spark-line',
  standalone: true,
  template: `
    <svg class="spark-svg" viewBox="0 0 80 28" preserveAspectRatio="none" aria-hidden="true">
      <path class="spark-area" [class]="dir()" [attr.d]="geom().area" />
      <path class="spark-line" [class]="dir()" [attr.d]="geom().line" />
      <circle class="spark-dot" [class]="dir()" [attr.cx]="geom().dotX" [attr.cy]="geom().dotY" />
    </svg>
  `
})
export class SparkLineComponent {
  points = input.required<number[]>();
  dir = input.required<'up' | 'down' | 'flat'>();

  geom = computed(() => {
    const pts = this.points();
    const W = 80;
    const H = 28;
    const PAD = 3;

    if (pts.length < 2) return { line: '', area: '', dotX: W, dotY: H / 2 };

    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const span = max - min || 1;
    const stepX = W / (pts.length - 1);

    const xy = pts.map((p, idx) => {
      const x = idx * stepX;
      const y = H - PAD - ((p - min) / span) * (H - PAD * 2);
      return [x, y] as const;
    });

    const coordinates = xy.map(([x, y]) => [x.toFixed(1), y.toFixed(1)].join(','));
    const line = `M${coordinates.join(' L')}`;
    const area = `${line} L${W},${H} L0,${H} Z`;
    const last = xy[xy.length - 1];
    
    return { line, area, dotX: last[0], dotY: last[1] };
  });
}
