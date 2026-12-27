import { PERGB, Pesgo, type PesgoChart } from 'proessentials-react';
import { positions, type Terrain } from '../terrain';
import { BACKGROUND, GRID, TEXT } from './colors';

interface Props {
  terrain: Terrain;
  row: number;
}

/** The elevations along the selected row. */
export function ProfileChart({ terrain, row }: Props) {
  return (
    <Pesgo
      className="chart"
      deps={[row]}
      onInit={(Pesgo1, E) => {
        const { size, lowest, highest } = terrain;
        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Area;
        Pesgo1.PeData.Subsets = 1;
        Pesgo1.PeData.Points = size;
        Pesgo1.PeData.X.CopyFrom(positions(terrain), 1, size);

        Pesgo1.PeString.MainTitle = '';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = 'West to east';
        Pesgo1.PeString.YAxisLabel = 'Elevation';
        Pesgo1.PeColor.BitmapGradientMode = false;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pesgo1.PeColor.Desk = BACKGROUND;
        Pesgo1.PeColor.GraphBackground = BACKGROUND;
        Pesgo1.PeColor.GraphForeground = GRID;
        Pesgo1.PeColor.Text = TEXT;
        Pesgo1.PeColor.SubsetColors[0] = PERGB(170, 64, 156, 255);
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.FontSize = E.FontSize.Medium;

        Pesgo1.PeGrid.Configure.ManualScaleControlY = E.ManualScaleControl.MinMax;
        Pesgo1.PeGrid.Configure.ManualMinY = lowest;
        Pesgo1.PeGrid.Configure.ManualMaxY = highest;
        Pesgo1.PeGrid.Configure.AutoMinMaxPadding = 0;
        Pesgo1.PeGrid.LineControl = E.GridLineControl.Both;
        Pesgo1.PeGrid.Style = E.GridStyle.Dot;

        // The menu offers the line and the area.
        Pesgo1.PePlot.Allow.Bar = false;
        Pesgo1.PePlot.Allow.Stick = false;
        Pesgo1.PePlot.Allow.Point = false;
        Pesgo1.PePlot.Allow.PointsPlusLine = false;
        Pesgo1.PePlot.Allow.Spline = false;
        Pesgo1.PePlot.Allow.SplineArea = false;
        Pesgo1.PePlot.Allow.PointsPlusSpline = false;
        Pesgo1.PePlot.Allow.Step = false;
        Pesgo1.PePlot.Allow.Ribbon = false;
        Pesgo1.PePlot.Allow.SplineRibbon = false;
        Pesgo1.PePlot.Allow.Bubble = false;
        Pesgo1.PePlot.Allow.BestFitLine = false;
        Pesgo1.PePlot.Allow.BestFitCurve = false;
        Pesgo1.PePlot.Allow.ContourLines = false;
        Pesgo1.PePlot.Allow.ContourColors = false;
        Pesgo1.PePlot.Allow.ContourColorsShadows = false;
        Pesgo1.PePlot.Allow.RectHeatmap = false;
        Pesgo1.PePlot.Allow.StackedData = false;

        Pesgo1.PeUserInterface.Allow.Zooming = E.AllowZooming.Horizontal;
        Pesgo1.PeUserInterface.Cursor.PromptTracking = true;
        Pesgo1.PeUserInterface.Cursor.PromptStyle = E.CursorPromptStyle.YValue;
        Pesgo1.PeUserInterface.Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Pesgo1.PeUserInterface.Allow.FocalRect = false;
        Pesgo1.PeConfigure.PrepareImages = true;
        Pesgo1.PeConfigure.CacheBmp = true;

        show(Pesgo1, terrain, row);
      }}
      onUpdate={Pesgo1 => show(Pesgo1, terrain, row)}
    />
  );
}

function show(Pesgo1: PesgoChart, { size, heights }: Terrain, row: number) {
  Pesgo1.PeData.Y.CopyFrom(heights.subarray(row * size, (row + 1) * size), 1, size);
  Pesgo1.PeFunction.ReinitializeResetImage();
}
