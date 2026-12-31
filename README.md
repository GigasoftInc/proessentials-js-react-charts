# React Chart Examples in TypeScript: 3D Surface, Heatmap, Line and Candlestick Charts

Four charts in one React app, drawn by the C++ engine of ProEssentials in WebAssembly, the 3D surface and the heatmap on WebGPU. The charts share React
state: move the cross-section, and the surface, the heatmap and the line chart follow.

**See this repo live now in your browser:**
**[Live React charts demo, 3D surface, heatmap and candlestick](https://gigasoft.com/react-charts-live-demo/)**. Nothing to install. The 3D surface needs WebGPU, the other charts do without.

![React charts: 3D surface with a cutting plane, heatmap, area chart and candlestick chart in one React app](docs/React-Charts-3D-Surface-Heatmap-Candlestick-ProEssentials.jpg)

- [React chart library](https://gigasoft.com/react-chart-library), what the library does and how it compares
- [proessentials-react on npm](https://www.npmjs.com/package/proessentials-react)
- [28 React chart examples](https://github.com/GigasoftInc/react-chart-examples-typescript-proessentials), one file each: line, bar, pie, contour, real-time, 3D
- [React candlestick chart with trading signals](https://github.com/GigasoftInc/react-candlestick-chart-trading-signals-proessentials), Bollinger Bands, RSI, stochastic, signals, popup and cursor
- [React real-time heatmap](https://github.com/GigasoftInc/react-realtime-heatmap-spectrogram-proessentials), live audio spectrogram with microphone
- [React 3D surface chart](https://github.com/GigasoftInc/react-3d-surface-chart-webgpu-proessentials), 1.8 million points on WebGPU, or your own picture
- [React 3D animation of DNA repair](https://github.com/GigasoftInc/react-3d-animation-molecular-modeling-visualization-dna-repair-proessentials), a molecular model with four enzymes at work
- [React real-time 3D surface](https://github.com/GigasoftInc/react-realtime-3d-surface-spectrogram-webgpu-proessentials), a ripple tank and a 3D spectrogram, all points new in every picture
- [React high performance chart](https://github.com/GigasoftInc/react-fastest-high-performance-chart-webgpu-proessentials), 100 million points, all new in every frame
- [React CT and MRI viewer](https://github.com/GigasoftInc/react-ct-mri-dicom-nifti-viewer-proessentials), opens DICOM and NIfTI, with 3D, slices, profile and histogram
- [React LiDAR viewer](https://github.com/GigasoftInc/react-lidar-point-cloud-viewer-las-laz-proessentials), opens LAS and LAZ, with map and cross section
- [React 3D weather radar](https://github.com/GigasoftInc/react-nexrad-3d-weather-radar-viewer-proessentials), live NEXRAD scans, storms in 3D
- [WPF and WinForms charts to React](https://gigasoft.com/wpf-winforms-to-react-charts), the same code in C# and React

---

## Run it

```
git clone https://github.com/GigasoftInc/proessentials-js-react-charts.git
cd proessentials-js-react-charts
npm install
npm start
```

Then open the address it prints.

---

## What is in it

| file | shows |
|---|---|
| `src/charts/SurfaceChart.tsx` | React 3D surface chart, 113,569 points on WebGPU, with a cutting plane |
| `src/charts/HeatmapChart.tsx` | React heatmap of the same data, a click selects the cross-section |
| `src/charts/ProfileChart.tsx` | React area chart of the selected row |
| `src/charts/CandlestickChart.tsx` | React candlestick chart with Bollinger Bands and volume |
| `src/App.tsx` | The state they share |

Each chart is one component. `onInit` sets the properties once, `onUpdate` runs when a value in `deps` changes:

```tsx
<Pesgo
  deps={[row]}
  onInit={(Pesgo1, E) => {
    Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Area;
    Pesgo1.PeData.Subsets = 1;
    Pesgo1.PeData.Points = size;
    show(Pesgo1, terrain, row);
  }}
  onUpdate={Pesgo1 => show(Pesgo1, terrain, row)}
/>
```

---

## Controls

| Input | Action |
| --- | --- |
| Slider, or a click in the heatmap | Moves the cross-section |
| Left drag on the surface | Rotate |
| Shift + drag on the surface | Pan |
| Mouse wheel on a chart | Zoom |
| Drag in the candlestick chart | Zoom to the box |
| Right click | Menu with export and customization |

---

## License

ProEssentials is a commercial product, free for commercial use under USD 250,000 annual revenue. See [PEJS-LICENSE.md](PEJS-LICENSE.md) and
[gigasoft.com/license](https://gigasoft.com/license).
