import { ImageResponse } from 'next/og';
import { readReport } from '../../../../lib/report-store';

export const runtime = 'nodejs';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const r = await readReport(id);

    if (!r) {
      return new Response('Report not found', { status: 404 });
    }

    const image = new ImageResponse(
      (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#103c32',
            color: '#ffffff',
            width: '100%',
            height: '100%',
            padding: 72,
            fontSize: 36,
          }}
        >
          <div style={{ display: 'flex' }}>
            TokenPilot | AI Cost Intelligence
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 92,
              marginTop: 40,
              fontWeight: 700,
            }}
          >
            ${r.savings.toFixed(2)}
          </div>

          <div style={{ display: 'flex', marginTop: 16 }}>
            Estimated monthly savings
          </div>

          <div style={{ display: 'flex', marginTop: 20 }}>
            {r.percent.toFixed(1)}% estimated reduction
          </div>

          <div
            style={{
              display: 'flex',
              marginTop: 40,
              fontSize: 26,
            }}
          >
            Preliminary estimate. Verify pricing before migration.
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );

    const buffer = await image.arrayBuffer();

    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Length': String(buffer.byteLength),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Report image generation failed:', error);

    return new Response('Unable to generate report image', {
      status: 500,
    });
  }
}