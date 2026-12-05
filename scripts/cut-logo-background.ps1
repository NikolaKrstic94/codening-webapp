# Cuts the flat background out of the logo PNGs and trims to the artwork.
# Run from the repo root: powershell -File scripts/cut-logo-background.ps1
# Reads the tile sources from Assets/ and writes the transparent, trimmed
# cuts into public/assets named by artwork (see the jobs at the bottom),
# printing the trimmed dimensions for the html width/height attrs.

Add-Type -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class LogoCut
{
    public static string Process(string src, string dst, int cut, int feather)
    {
        using (Bitmap bmp = new Bitmap(src))
        {
            int w = bmp.Width, h = bmp.Height;
            BitmapData data = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
            byte[] px = new byte[data.Stride * h];
            Marshal.Copy(data.Scan0, px, 0, px.Length);
            bmp.UnlockBits(data);

            int bgB = px[0], bgG = px[1], bgR = px[2]; // corner pixel is background

            int minX = w, minY = h, maxX = -1, maxY = -1;
            for (int i = 0; i < w * h; i++)
            {
                int o = i * 4;
                int d = Math.Abs(px[o + 2] - bgR) + Math.Abs(px[o + 1] - bgG) + Math.Abs(px[o] - bgB);
                if (d <= cut)
                {
                    px[o + 3] = 0;
                    continue;
                }
                if (d <= feather)
                {
                    // edge pixel blended toward the background: fade it out
                    int alpha = 255 * (d - cut) / (feather - cut);
                    if (px[o + 3] > alpha) px[o + 3] = (byte)alpha;
                }
                if (px[o + 3] > 0)
                {
                    int x = i % w, y = i / w;
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                }
            }

            int cw = maxX - minX + 1, ch = maxY - minY + 1;
            using (Bitmap outBmp = new Bitmap(cw, ch, PixelFormat.Format32bppArgb))
            {
                BitmapData od = outBmp.LockBits(new Rectangle(0, 0, cw, ch), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
                byte[] opx = new byte[od.Stride * ch];
                for (int y = 0; y < ch; y++)
                {
                    Buffer.BlockCopy(px, (minY + y) * data.Stride + minX * 4, opx, y * od.Stride, cw * 4);
                }
                Marshal.Copy(opx, 0, od.Scan0, opx.Length);
                outBmp.UnlockBits(od);
                outBmp.Save(dst, ImageFormat.Png);
            }
            return cw + "x" + ch;
        }
    }
}
'@ -ReferencedAssemblies System.Drawing

# The output names follow the artwork, not the tile: the light-tile source
# contains the dark (navy) artwork, so it is exported as *-dark.png and used
# on light themes, and vice versa.
$jobs = @(
  @{ src = 'Assets/codening-full-logo-light.png'; dst = 'public/assets/codening-full-logo-dark.png' },
  @{ src = 'Assets/codening-full-logo-dark.png';  dst = 'public/assets/codening-full-logo-light.png' },
  @{ src = 'Assets/codening-co-light.png';        dst = 'public/assets/codening-co-dark.png' },
  @{ src = 'Assets/codening-co-dark.png';         dst = 'public/assets/codening-co-light.png' }
)
foreach ($j in $jobs) {
  $size = [LogoCut]::Process((Resolve-Path $j.src).Path, $j.dst, 30, 110)
  Write-Output "$($j.dst): trimmed to $size"
}
