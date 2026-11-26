/**
 * Pariksha SVG Chart Generators
 * Lightweight, zero-dependency SVG chart components for the analytics dashboard.
 */

export function renderRadialProgress(percentage, options = {}) {
  const { size = 100, strokeWidth = 8, color = '#4f46e5', bgColor = 'rgba(255,255,255,0.08)', label = '' } = options;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percentage / 100) * circumference;
  const cx = size / 2;

  return `
    <div class="radial-progress-wrap" style="width:${size}px;height:${size}px;position:relative;">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${bgColor}" stroke-width="${strokeWidth}"/>
        <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${color}" stroke-width="${strokeWidth}"
          stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"
          stroke-linecap="round" transform="rotate(-90 ${cx} ${cx})"
          style="transition: stroke-dashoffset 0.6s ease;"/>
      </svg>
      <div class="radial-label" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
        <span style="font-size:${size > 80 ? 22 : 16}px;font-weight:900;color:var(--text-main);">${percentage}%</span>
        ${label ? `<span style="font-size:10px;color:var(--text-muted);margin-top:2px;">${label}</span>` : ''}
      </div>
    </div>
  `;
}

export function renderMiniBarChart(data, options = {}) {
  const { width = 300, height = 80, barColor = '#4f46e5', barWidth = 8, gap = 4 } = options;
  if (!data || data.length === 0) return '<div class="chart-empty">No data</div>';

  const max = Math.max(...data.map(d => d.value), 1);
  const totalBars = data.length;
  const effectiveBarWidth = Math.min(barWidth, (width - gap * totalBars) / totalBars);

  const bars = data.map((d, i) => {
    const barH = Math.max(2, (d.value / max) * (height - 20));
    const x = i * (effectiveBarWidth + gap) + gap;
    const y = height - barH - 16;
    const fill = d.color || barColor;
    return `
      <rect x="${x}" y="${y}" width="${effectiveBarWidth}" height="${barH}" rx="2" fill="${fill}" opacity="0.85">
        <title>${d.label || ''}: ${d.value}</title>
      </rect>
      ${d.label ? `<text x="${x + effectiveBarWidth / 2}" y="${height - 2}" text-anchor="middle" font-size="8" fill="var(--text-muted)">${d.label}</text>` : ''}
    `;
  }).join('');

  const svgWidth = totalBars * (effectiveBarWidth + gap) + gap;

  return `
    <div class="mini-bar-chart" style="overflow-x:auto;">
      <svg width="${Math.max(svgWidth, 60)}" height="${height}" viewBox="0 0 ${Math.max(svgWidth, 60)} ${height}">
        ${bars}
      </svg>
    </div>
  `;
}

export function renderSparkline(values, options = {}) {
  const { width = 200, height = 40, color = '#10b981', fillColor = 'rgba(16,185,129,0.1)' } = options;
  if (!values || values.length < 2) return '';

  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const step = width / (values.length - 1);

  const points = values.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  });

  const linePath = `M${points.join(' L')}`;
  const fillPath = `${linePath} L${width},${height} L0,${height} Z`;

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" class="sparkline-svg">
      <path d="${fillPath}" fill="${fillColor}"/>
      <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${(values.length - 1) * step}" cy="${height - ((values[values.length - 1] - min) / range) * (height - 4) - 2}" r="3" fill="${color}"/>
    </svg>
  `;
}

export function renderHeatmapRow(dates, activityMap, options = {}) {
  const { cellSize = 14, gap = 2 } = options;

  return dates.map(dateStr => {
    const activity = activityMap[dateStr] || {};
    const count = activity.questionsAttempted || 0;
    let intensity;
    if (count === 0) intensity = 'var(--bg-surface-elevated)';
    else if (count <= 5) intensity = 'rgba(79,70,229,0.25)';
    else if (count <= 15) intensity = 'rgba(79,70,229,0.5)';
    else if (count <= 30) intensity = 'rgba(79,70,229,0.75)';
    else intensity = '#4f46e5';

    const day = new Date(dateStr).getDate();
    return `<div class="heatmap-cell" style="width:${cellSize}px;height:${cellSize}px;background:${intensity};border-radius:3px;cursor:default;" title="${dateStr}: ${count} questions"></div>`;
  }).join('');
}

export function renderProgressBar(value, max, options = {}) {
  const { height = 6, color = '#4f46e5', bgColor = 'var(--bg-surface-elevated)', label = '' } = options;
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;

  return `
    <div class="progress-bar-wrap">
      ${label ? `<div class="progress-bar-label" style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
        <span style="color:var(--text-secondary);">${label}</span>
        <span style="color:var(--text-main);font-weight:700;">${value}/${max}</span>
      </div>` : ''}
      <div class="progress-track" style="height:${height}px;background:${bgColor};border-radius:${height/2}px;overflow:hidden;">
        <div class="progress-fill" style="width:${pct}%;height:100%;background:${color};border-radius:${height/2}px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `;
}
