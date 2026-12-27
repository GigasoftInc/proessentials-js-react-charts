import { Pe3do, type Pe3doChart, type Pe3doEnums } from 'proessentials-react';
import { positions, type Terrain } from '../terrain';
import { BACKGROUND, MARKER, PLANE, TEXT, type Palette } from './colors';

interface Props {
  terrain: Terrain;
  row: number;
  palette: Palette;
}

/** The terrain as a 3D surface on WebGPU. Drag to rotate, use the wheel to zoom. */
export function SurfaceChart({ terrain, row, palette }: Props) {
  return (
    <Pe3do
      className="chart"
      deps={[row, palette]}
      onInit={(Pe3do1, E) => {
        const { size, heights } = terrain;
        Pe3do1.PeFunction.Reset();
        Pe3do1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;
        Pe3do1.PePlot.PolyMode = E.PolyMode.SurfacePolygons;
        Pe3do1.PePlot.Method = E.ThreeDGraphPlottingMethod.Four;

        Pe3do1.PeData.Subsets = size;
        Pe3do1.PeData.Points = size;
        Pe3do1.PeData.DuplicateDataX = E.DuplicateData.PointIncrement;
        Pe3do1.PeData.DuplicateDataZ = E.DuplicateData.SubsetIncrement;
        Pe3do1.PeData.X.CopyFrom(positions(terrain), 1, size);
        Pe3do1.PeData.Z.CopyFrom(positions(terrain), 1, size);
        Pe3do1.PeData.Y.CopyFrom(heights, size, size);

        Pe3do1.PeString.MainTitle = '';
        Pe3do1.PeString.SubTitle = '';
        Pe3do1.PeString.XAxisLabel = 'West to east';
        Pe3do1.PeString.YAxisLabel = 'Elevation';
        Pe3do1.PeString.ZAxisLabel = 'South to north';
        Pe3do1.PeColor.BitmapGradientMode = false;
        Pe3do1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pe3do1.PeColor.Desk = BACKGROUND;
        Pe3do1.PeColor.GraphBackground = BACKGROUND;
        Pe3do1.PeColor.Text = TEXT;
        Pe3do1.PeFont.Fixed = true;
        Pe3do1.PeFont.FontSize = E.FontSize.Medium;
        Pe3do1.PeLegend.Show = false;
        Pe3do1.PeLegend.Location = E.LegendLocation.Left;
        Pe3do1.PeLegend.ContourStyle = true;
        Pe3do1.PeLegend.ContourLegendPrecision = E.ContourLegendPrecision.TwoDecimals;
        Pe3do1.PeUserInterface.Menu.PlotMethod = E.MenuControl.Hide;

        Pe3do1.PeGrid.Option.GridAspectX = 3;
        Pe3do1.PeGrid.Option.GridAspectZ = 3;
        Pe3do1.PePlot.Option.DxFitControlShape = false;
        Pe3do1.PePlot.Option.DxZoom = -4.6;
        Pe3do1.PePlot.Option.DxViewportX = 0.35;
        Pe3do1.PePlot.Option.DxViewportY = 0.75;
        Pe3do1.PeUserInterface.Scrollbar.ViewingHeight = 34;
        Pe3do1.PeUserInterface.Scrollbar.DegreeOfRotation = 112;
        Pe3do1.PeUserInterface.Scrollbar.MouseDraggingX = true;
        Pe3do1.PeUserInterface.Scrollbar.MouseDraggingY = true;
        Pe3do1.PeUserInterface.Scrollbar.HorzScrollBar = false;
        Pe3do1.PeUserInterface.Scrollbar.VertScrollBar = false;
        Pe3do1.PeUserInterface.Allow.FocalRect = false;
        Pe3do1.PeConfigure.PrepareImages = true;
        Pe3do1.PeFunction.SetLight(0, -2.2, -7.3, 8.3);

        show(Pe3do1, E, terrain, row, palette);
      }}
      onUpdate={(Pe3do1, E) => show(Pe3do1, E, terrain, row, palette)}
    />
  );
}

function show(Pe3do1: Pe3doChart, E: Pe3doEnums, terrain: Terrain, row: number, palette: Palette) {
  Pe3do1.PeColor.ContourColorBlends = 10;
  Pe3do1.PeColor.ContourColorSet = E.ContourColorSet[palette];
  Pe3do1.PeFunction.Force3dxNewColors = true;

  // The cross-section: a glass plane, and the line where it cuts the surface.
  const { size, heights, lowest, highest } = terrain;
  const { Graph } = Pe3do1.PeAnnotation;
  const Type = E.GraphAnnotationType;
  let index = 0;
  const add = (type: number, color: number, x: number, y: number) => {
    Graph.Type[index] = type;
    Graph.Color[index] = color;
    Graph.X[index] = x;
    Graph.Y[index] = y;
    Graph.Z[index] = row;
    index++;
  };
  const top = highest + (highest - lowest) * 0.3;
  add(Type.StartPoly, PLANE, 0, lowest);
  add(Type.AddPolyPoint, PLANE, size - 1, lowest);
  add(Type.AddPolyPoint, PLANE, size - 1, top);
  add(Type.EndPolygon, PLANE, 0, top);
  const gap = (highest - lowest) * 0.015;
  for (let column = 0; column < size; column++) {
    add(column === 0 ? Type.MediumSolidLine : Type.LineContinue, MARKER, column, heights[row * size + column] + gap);
  }
  Graph.Show = true;
  Pe3do1.PeAnnotation.Show = true;
  Pe3do1.PeAnnotation.InFront = true;
  Pe3do1.PeFunction.Force3dxAnnotVerticeRebuild = true;
  Pe3do1.PeFunction.ReinitializeResetImage();
}
