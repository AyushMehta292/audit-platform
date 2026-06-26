import { v4 as uuidv4 } from 'uuid';

/**
 * Selfie capture stub — front camera only, GPS watermark on-device.
 * Full implementation uses expo-camera + expo-location + canvas/Skia overlay.
 */

export interface SelfieCaptureResult {
  localPath: string;
  clientUuid: string;
  gpsLat: number;
  gpsLng: number;
  watermarked: boolean;
}

export async function captureSelfieWithWatermark(): Promise<SelfieCaptureResult> {
  // Stub: real impl opens front camera, blocks gallery, burns GPS+timestamp on image
  return {
    localPath: '/local/selfies/stub.jpg',
    clientUuid: uuidv4(),
    gpsLat: 28.6139,
    gpsLng: 77.209,
    watermarked: true,
  };
}

export function SelfieCaptureStub() {
  return null;
}
