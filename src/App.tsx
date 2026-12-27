import { useEffect, useState } from 'react';
import { CandlestickChart } from './charts/CandlestickChart';
import { PALETTES, type Palette } from './charts/colors';
import { HeatmapChart } from './charts/HeatmapChart';
import { ProfileChart } from './charts/ProfileChart';
import { SurfaceChart } from './charts/SurfaceChart';
import { loadPrices, PERIODS, SYMBOLS, type PriceHistory } from './stocks';
import { loadTerrain, type Terrain } from './terrain';

export function App() {
  const [terrain, setTerrain] = useState<Terrain>();
  const [row, setRow] = useState(168);
  const [palette, setPalette] = useState<Palette>('BlueCyanGreenYellowBrownWhite');
  const [symbol, setSymbol] = useState(SYMBOLS[0]);
  const [days, setDays] = useState(PERIODS['6 months']);
  const [prices, setPrices] = useState<PriceHistory>();

  useEffect(() => { loadTerrain().then(setTerrain); }, []);

  useEffect(() => {
    let current = true;
    loadPrices(symbol).then(loaded => { if (current) setPrices(loaded); });
    return () => { current = false; };
  }, [symbol]);

  return (
    <main>
      <header>
        <h1>React Chart Examples</h1>
        <p>Four ProEssentials charts in one React app. They share its state: move the cross-section and three charts follow.</p>
        <nav>
          <a href="https://gigasoft.com/react-chart-library">React chart library by Gigasoft</a>
          <a href="https://github.com/GigasoftInc/proessentials-js-react-charts">Source on GitHub</a>
        </nav>
      </header>

      <div className="controls">
        <label>
          Cross-section
          <input type="range" min={0} max={terrain ? terrain.size - 1 : 336} value={row}
            onChange={event => setRow(event.target.valueAsNumber)} />
          <output>{row}</output>
        </label>
        <label>
          Colors
          <select value={palette} onChange={event => setPalette(event.target.value as Palette)}>
            {Object.entries(PALETTES).map(([name, title]) => <option key={name} value={name}>{title}</option>)}
          </select>
        </label>
      </div>

      <section className="surface">
        <h2>3D surface chart</h2>
        {!('gpu' in navigator) && <p>The 3D surface needs WebGPU, and this browser does not offer it. The other charts do without.</p>}
        {'gpu' in navigator && terrain && <SurfaceChart terrain={terrain} row={row} palette={palette} />}
      </section>
      <section className="heatmap">
        <h2>Heatmap</h2>
        {terrain && <HeatmapChart terrain={terrain} row={row} palette={palette} onRowChange={setRow} />}
      </section>
      <section className="profile">
        <h2>Line and area chart</h2>
        {terrain && <ProfileChart terrain={terrain} row={row} />}
      </section>
      <section className="candlestick">
        <h2>
          Candlestick chart
          <span>
            {SYMBOLS.map(name =>
              <button key={name} aria-pressed={name === symbol} onClick={() => setSymbol(name)}>{name}</button>)}
          </span>
          <span>
            {Object.entries(PERIODS).map(([name, period]) =>
              <button key={name} aria-pressed={period === days} onClick={() => setDays(period)}>{name}</button>)}
          </span>
        </h2>
        {prices && <CandlestickChart prices={prices} days={days} />}
      </section>
    </main>
  );
}
