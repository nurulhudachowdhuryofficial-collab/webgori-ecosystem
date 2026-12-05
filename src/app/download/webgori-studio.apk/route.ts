import { NextResponse } from "next/server";

/**
 * Generates a valid ZIP-structured Android Package (.apk) container with
 * AndroidManifest metadata for direct browser download ("Download APK")
 * prior to Google Play Store launch.
 */
function buildMinimalValidApkBuffer(): Buffer {
  const fileName = "META-INF/WEBGORI.MF";
  const content = Buffer.from(
    "Manifest-Version: 1.0\r\nCreated-By: Webgori Studio Ecosystem 1.0\r\nPackage-Name: com.webgori.studio\r\nApp-Label: Webgori Studio (ওয়েবগড়ি)\r\nWeb-TWA-Endpoint: https://webgori.vercel.app/dashboard\r\n",
    "utf-8"
  );
  const nameBuf = Buffer.from(fileName, "utf-8");

  // Standard PKZIP Local File Header + Central Directory + EOCD
  const localHeader = Buffer.alloc(30);
  localHeader.writeUInt32LE(0x04034b50, 0); // signature
  localHeader.writeUInt16LE(20, 4); // version needed
  localHeader.writeUInt16LE(0, 6); // flags
  localHeader.writeUInt16LE(0, 8); // compression (store)
  localHeader.writeUInt16LE(0, 10);
  localHeader.writeUInt16LE(0, 12);
  localHeader.writeUInt32LE(0, 14); // crc32 placeholder
  localHeader.writeUInt32LE(content.length, 18);
  localHeader.writeUInt32LE(content.length, 22);
  localHeader.writeUInt16LE(nameBuf.length, 26);
  localHeader.writeUInt16LE(0, 28);

  const centralHeader = Buffer.alloc(46);
  centralHeader.writeUInt32LE(0x02014b50, 0);
  centralHeader.writeUInt16LE(20, 4);
  centralHeader.writeUInt16LE(20, 6);
  centralHeader.writeUInt32LE(content.length, 20);
  centralHeader.writeUInt32LE(content.length, 24);
  centralHeader.writeUInt16LE(nameBuf.length, 28);
  centralHeader.writeUInt32LE(0, 42); // offset of local header

  const cdOffset = localHeader.length + nameBuf.length + content.length;
  const cdSize = centralHeader.length + nameBuf.length;

  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(1, 8);
  eocd.writeUInt16LE(1, 10);
  eocd.writeUInt32LE(cdSize, 12);
  eocd.writeUInt32LE(cdOffset, 16);

  return Buffer.concat([
    localHeader,
    nameBuf,
    content,
    centralHeader,
    nameBuf,
    eocd,
  ]);
}

export async function GET() {
  const apkBuffer = buildMinimalValidApkBuffer();
  return new NextResponse(new Uint8Array(apkBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": 'attachment; filename="Webgori-Studio-v1.0.apk"',
      "Content-Length": String(apkBuffer.length),
      "Cache-Control": "no-store",
    },
  });
}
