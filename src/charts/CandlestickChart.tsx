import { PERGB, Pego, type PegoChart } from 'proessentials-react';
import { bollinger, type PriceHistory } from '../stocks';
import { BACKGROUND, GRID, TEXT } from './colors';

interface Props {
  prices: PriceHistory;
  /** Trading days to show, counted from the latest. */
  days: number;
}

/** Daily prices with Bollinger Bands and volume. Drag to zoom, use the wheel to zoom in time. */
export function CandlestickChart({ prices, days }: Props) {
  return (
    <Pego
      className="chart"
      deps={[prices, days]}
      onInit={(Pego1, E) => {
        // High, low, open, close and three Bollinger lines above, volume below.
        Pego1.PeData.Subsets = 8;
        Pego1.PeGrid.MultiAxesSubsets[0] = 7;
        Pego1.PeGrid.MultiAxesSubsets[1] = 1;
        Pego1.PeGrid.MultiAxesProportions[0] = 0.8;
        Pego1.PeGrid.MultiAxesProportions[1] = 0.2;

        Pego1.PeGrid.WorkingAxis = 0;
        Pego1.PePlot.Method = E.GraphPlottingMethod.SpecificPlotMode;
        Pego1.PePlot.SpecificPlotMode = E.SpecificPlotMode.BoxPlot;
        Pego1.PePlot.ComparisonSubsets = 3;
        Pego1.PeGrid.Option.ShowYAxis = E.ShowAxis.GridNumbers;
        Pego1.PeGrid.WorkingAxis = 1;
        Pego1.PePlot.Method = E.GraphPlottingMethod.Bar;
        Pego1.PeGrid.Option.ShowYAxis = E.ShowAxis.GridNumbers;
        Pego1.PeGrid.WorkingAxis = 0;

        // One point per trading day.
        Pego1.PeData.DateTimeMode = true;
        Pego1.PeData.UsingXDataii = true;
        Pego1.PeData.DeltasPerDay = 1;
        Pego1.PeData.DeltaX = -1;
        Pego1.PeGrid.Option.YearMonthDayPrompt = E.YearMonthDayPrompt.InsideTop;
        Pego1.PeGrid.Option.MonthLabelType = E.MonthLabelType.ThreeCharacters;

        const labels = ['High', 'Low', 'Open', 'Close', 'Bollinger upper', 'Average 20 days', 'Bollinger lower', 'Volume'];
        labels.forEach((label, subset) => { Pego1.PeString.SubsetLabels[subset] = label; });
        const colors = [
          TEXT, PERGB(255, 235, 70, 70), PERGB(255, 235, 70, 70), PERGB(255, 40, 190, 110),
          PERGB(255, 110, 200, 220), PERGB(255, 230, 180, 40), PERGB(255, 110, 200, 220), PERGB(255, 64, 156, 255),
        ];
        colors.forEach((color, subset) => { Pego1.PeColor.SubsetColors[subset] = color; });
        labels.forEach((_, subset) => { Pego1.PePlot.SubsetLineTypes[subset] = E.LineType.ThinSolid; });

        Pego1.PeString.MainTitle = '';
        Pego1.PeString.SubTitle = '';
        Pego1.PeString.XAxisLabel = '';
        Pego1.PeString.YAxisLabel = '';
        Pego1.PeColor.BitmapGradientMode = false;
        Pego1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pego1.PeColor.Desk = BACKGROUND;
        Pego1.PeColor.GraphBackground = BACKGROUND;
        Pego1.PeColor.GraphForeground = GRID;
        Pego1.PeColor.Text = TEXT;
        Pego1.PePlot.Option.SpecificPlotModeColor = true;
        Pego1.PePlot.Option.OhlcMinWidth = 4;
        Pego1.PePlot.DataShadows = E.DataShadows.None;
        Pego1.PeLegend.Style = E.LegendStyle.OneLineTopOfAxis;
        Pego1.PeLegend.SimpleLine = true;
        Pego1.PeFont.Fixed = true;
        Pego1.PeFont.FontSize = E.FontSize.Medium;
        Pego1.PeData.Precision = E.DataPrecision.TwoDecimals;
        Pego1.PeGrid.Option.YAxisOnRight = true;
        Pego1.PeGrid.LineControl = E.GridLineControl.Both;
        Pego1.PeGrid.Style = E.GridStyle.Dot;

        Pego1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
        Pego1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Pego1.PeUserInterface.Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalZoom;
        Pego1.PeUserInterface.Cursor.PromptTracking = true;
        Pego1.PeUserInterface.Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Pego1.PeUserInterface.Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Pego1.PeUserInterface.Menu.DataShadow = E.MenuControl.Hide;
        Pego1.PeUserInterface.Allow.FocalRect = false;
        Pego1.PeConfigure.PrepareImages = true;
        Pego1.PeConfigure.CacheBmp = true;

        show(Pego1, prices, days);
      }}
      onUpdate={Pego1 => show(Pego1, prices, days)}
    />
  );
}

function show(Pego1: PegoChart, prices: PriceHistory, days: number) {
  const { upper, middle, lower } = bollinger(prices.close);
  const subsets = [prices.high, prices.low, prices.open, prices.close, upper, middle, lower, prices.volume];
  const first = Math.max(0, prices.dates.length - days);
  const points = prices.dates.length - first;

  Pego1.PeData.Points = points;
  Pego1.PeData.StartTime = prices.dates[first];
  for (let point = 0; point < points; point++) {
    subsets.forEach((values, subset) => {
      Pego1.PeData.Y[subset][point] = values[first + point] ?? Pego1.PeData.NullDataValue;
    });
    Pego1.PeData.Xii[0][point] = prices.dates[first + point];
    Pego1.PeData.PointLabels[point] = prices.labels[first + point];
  }
  Pego1.PeGrid.Zoom.Mode = false;
  Pego1.PeFunction.ReinitializeResetImage();
}
