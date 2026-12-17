const chart = document.querySelector('canvas');
const note = document.querySelector('.chart-note');
const ctx = chart.getContext('2d');
const controls = document.querySelector('fieldset');

function demand(hour, withSpike) {
  const cycle = 0.46 + 0.12 * Math.sin(hour * Math.PI / 12 - 1.3);
  const spike = withSpike ? 0.37 * Math.exp(-((hour - 18) ** 2) / 5) : 0;
  return cycle + spike;
}

function render(withSpike) {
  const width = chart.width;
  const height = chart.height;
  const left = 48;
  const top = 28;
  const right = width - 30;
  const bottom = height - 63;

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = '#2b3b4b';
  ctx.lineWidth = 2;
  ctx.font = '26px system-ui';
  ctx.fillStyle = '#adbed0';
  ctx.textAlign = 'center';

  for (let hour = 0; hour <= 24; hour += 6) {
    const x = left + (right - left) * hour / 24;
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x, bottom);
    ctx.stroke();
    ctx.fillText(String(hour).padStart(2, '0') + ':00', x + (hour === 24 ? -16 : 0), height - 19);
  }

  for (const fraction of [0, .25, .5, .75, 1]) {
    const y = top + fraction * (bottom - top);
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  }

  const curves = [
    { color: '#8cf6c7', dash: [], sample: hour => demand(hour, withSpike) },
    { color: '#c0afff', dash: [11, 10], sample: hour => demand(hour - 1.25, withSpike) }
  ];

  for (const curve of curves) {
    ctx.beginPath();
    ctx.strokeStyle = curve.color;
    ctx.lineWidth = 5;
    ctx.setLineDash(curve.dash);
    for (let step = 0; step <= 96; step++) {
      const x = left + (right - left) * step / 96;
      const y = bottom - (bottom - top) * curve.sample(step / 4);
      if (step === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  ctx.setLineDash([]);
  note.textContent = withSpike
    ? 'Demand jumps around 18:00. The lagged forecast peaks 75 minutes later.'
    : 'Both curves follow a regular demand cycle, with a small forecast lag.';
}

if (ctx) {
  const selectedScenario = () => controls.querySelector('input:checked').value === 'spike';
  controls.addEventListener('change', () => render(selectedScenario()));
  render(selectedScenario());
}
