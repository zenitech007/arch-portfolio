import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ width: string; height: string }> }
) {
    // You must AWAIT the params before you can use width and height!
    const { width, height } = await params;

    const w = parseInt(width, 10);
    const h = parseInt(height, 10);

    // Basic validation
    if (isNaN(w) || isNaN(h)) {
        return new NextResponse("Invalid dimensions", { status: 400 });
    }

    // Generate SVG placeholder
    const svg = `
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#e5e7eb"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        fill="#6b7280" font-size="20">
        ${w} x ${h}
      </text>
    </svg>
  `;

    return new NextResponse(svg, {
        headers: {
            "Content-Type": "image/svg+xml",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
}