import { useRef } from 'react';
import { Pesgo, type PesgoChart, type PesgoEnums } from 'proessentials-react';
import { positions, type Terrain } from '../terrain';
import { BACKGROUND, MARKER, TEXT, type Palette } from './colors';

interface Props {
  terrain: Terrain;
  row: number;
  palette: Palette;
  onRowChange: (row: number) => void;
}

/** The same terrain as a heatmap. A click sets the cross-section for the other charts. */
export function HeatmapChart({ terrain, row, palette, onRowChange }: Props) {
  const chart = useRef<PesgoChart>(null);

  return (
    <Pesgo
      ref={chart}
      className="chart"
      onClick={() => {
        const point = chart.current && pointAtMouse(chart.current);
        if (point) onRowChange(point.row);
      }}
      deps={[row, palette]}
      onInit={(Pesgo1, E) => {
        const { size, heights } = terrain;
        Pesgo1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;
        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.ContourColors;
        Pesgo1.PePlot.Allow.ContourColors = true;

        Pesgo1.PeData.Subsets = size;
        Pesgo1.PeData.Points = size;
        Pesgo1.PeData.DuplicateDataX = E.DuplicateData.PointIncrement;
        Pesgo1.PeData.DuplicateDataY = E.DuplicateData.SubsetIncrement;
        Pesgo1.PeData.X.CopyFrom(positions(terrain), 1, size);
        Pesgo1.PeData.Y.CopyFrom(positions(terrain), 1, size);
        Pesgo1.PeData.Z.CopyFrom(heights, size, size);

        Pesgo1.PeString.MainTitle = '';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = '';
        Pesgo1.PeString.YAxisLabel = '';
        Pesgo1.PeColor.BitmapGradientMode = false;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pesgo1.PeColor.Desk = BACKGROUND;
        Pesgo1.PeColor.GraphBackground = BACKGROUND;
        Pesgo1.PeColor.Text = TEXT;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.FontSize = E.FontSize.Medium;
        Pesgo1.PeGrid.Configure.AutoMinMaxPadding = 0;
        Pesgo1.PeGrid.LineControl = E.GridLineControl.None;
        Pesgo1.PeLegend.ContourStyle = true;
        Pesgo1.PeLegend.ContourLegendPrecision = E.ContourLegendPrecision.ZeroDecimals;
        Pesgo1.PeLegend.Location = E.LegendLocation.Right;

        Pesgo1.PeUserInterface.Cursor.PromptTracking = true;
        Pesgo1.PeUserInterface.Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Pesgo1.PeUserInterface.Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Pesgo1.PeUserInterface.Cursor.TrackingCustomDataText = true;
        Pesgo1.PeCustomTrackingDataText.add((_, event) => {
          const point = pointAtMouse(Pesgo1);
          event.trackingText = point ? `Elevation ${heights[point.row * size + point.column].toFixed(0)}` : '';
        });
        Pesgo1.PeUserInterface.Menu.PlotMethod = E.MenuControl.Hide;
        Pesgo1.PeUserInterface.Menu.DataShadow = E.MenuControl.Hide;
        Pesgo1.PeUserInterface.Menu.MarkDataPoints = E.MenuControl.Hide;
        Pesgo1.PeUserInterface.Allow.FocalRect = false;
        Pesgo1.PeConfigure.PrepareImages = true;
        Pesgo1.PeConfigure.CacheBmp = true;

        show(Pesgo1, E, row, palette);
      }}
      onUpdate={(Pesgo1, E) => show(Pesgo1, E, row, palette)}
    />
  );
}

function pointAtMouse(Pesgo1: PesgoChart) {
  const mouse = Pesgo1.PeUserInterface.Cursor.LastMouseMove;
  const { ok, graphX, graphY } = Pesgo1.PeFunction.ConvPixelToGraph(mouse.x, mouse.y);
  return ok ? { column: Math.round(graphX), row: Math.round(graphY) } : undefined;
}

function show(Pesgo1: PesgoChart, E: PesgoEnums, row: number, palette: Palette) {
  Pesgo1.PeColor.ContourColorBlends = 10;
  Pesgo1.PeColor.ContourColorSet = E.ContourColorSet[palette];
  Pesgo1.PeFunction.Force3dxNewColors = true;

  Pesgo1.PeAnnotation.Line.YAxis[0] = row;
  Pesgo1.PeAnnotation.Line.YAxisType[0] = E.LineAnnotationType.MediumSolid;
  Pesgo1.PeAnnotation.Line.YAxisColor[0] = MARKER;
  Pesgo1.PeAnnotation.Line.YAxisInFront[0] = E.AnnotationInFront.InFront;
  Pesgo1.PeAnnotation.Line.YAxisShow = true;
  Pesgo1.PeAnnotation.Show = true;
  Pesgo1.PeFunction.ReinitializeResetImage();
}
