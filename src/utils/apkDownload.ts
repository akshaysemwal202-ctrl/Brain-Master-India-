export interface ApkReleaseInfo {
  available: boolean;
  checking: boolean;
  downloadUrl: string;
  fileName: string;
  version: string;
  sizeLabel: string;
  minAndroid: string;
  isExternalUrl: boolean;
}

/**
 * Default local path where a signed Android APK binary can be hosted.
 * Placing a genuine APK at /public/downloads/brain-master-india.apk
 * OR configuring VITE_APK_DOWNLOAD_URL / public/downloads/apk-release.json
 * automatically activates direct download and removes the "Coming Soon" label.
 */
export const APK_DOWNLOAD_URL = '/downloads/brain-master-india.apk';
export const APK_META_URL = '/downloads/apk-release.json';
export const APK_DEFAULT_FILENAME = 'Brain-Master-India.apk';
export const APK_DEFAULT_VERSION = 'v1.0.0';
const MIN_GENUINE_APK_BYTES = 50_000;

interface ApkMetaJson {
  version?: string;
  fileName?: string;
  sizeLabel?: string;
  minAndroid?: string;
  downloadUrl?: string;
}

const PLACEHOLDER_PATTERNS = [
  'example.com',
  'yourdomain',
  'your-domain',
  'my_apk_url',
  'placeholder',
  'localhost',
  '127.0.0.1',
];

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'Coming Soon';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

export function isValidExternalApkUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  if (PLACEHOLDER_PATTERNS.some((p) => lower.includes(p))) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return false;
    // Must point to an .apk file path (query params allowed for signed CDN links)
    return parsed.pathname.toLowerCase().endsWith('.apk');
  } catch {
    return false;
  }
}

export function isValidLocalApkPath(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  return trimmed.startsWith('/downloads/') && trimmed.toLowerCase().endsWith('.apk');
}

/**
 * Verifies that a same-origin file is a real Android APK binary:
 * 1. HTTP 200 and non-HTML / non-text content-type
 * 2. Byte size > 50 KB
 * 3. First 4 bytes match the ZIP/APK magic header (PK\x03\x04)
 */
async function verifyLocalApkBinary(
  localUrl: string
): Promise<{ valid: boolean; byteSize: number }> {
  try {
    const headRes = await fetch(localUrl, { method: 'HEAD', cache: 'no-store' });
    const contentType = (headRes.headers.get('content-type') || '').toLowerCase();
    const contentLength = Number(headRes.headers.get('content-length') || '0');

    if (
      !headRes.ok ||
      contentType.includes('text/html') ||
      contentType.includes('text/plain') ||
      contentType.includes('application/json') ||
      contentLength < MIN_GENUINE_APK_BYTES
    ) {
      return { valid: false, byteSize: 0 };
    }

    // Confirm genuine APK/ZIP magic header (0x50 0x4B 0x03 0x04)
    const rangeRes = await fetch(localUrl, {
      method: 'GET',
      headers: { Range: 'bytes=0-3' },
      cache: 'no-store',
    });

    if (!rangeRes.ok) {
      return { valid: false, byteSize: 0 };
    }

    const buf = await rangeRes.arrayBuffer();
    const bytes = new Uint8Array(buf);
    const hasZipSignature =
      bytes.length >= 4 &&
      bytes[0] === 0x50 &&
      bytes[1] === 0x4b &&
      bytes[2] === 0x03 &&
      bytes[3] === 0x04;

    if (!hasZipSignature) {
      return { valid: false, byteSize: 0 };
    }

    return { valid: true, byteSize: contentLength };
  } catch {
    return { valid: false, byteSize: 0 };
  }
}

/**
 * Resolves and validates whether a real, installable Android APK is available.
 * Never activates on placeholder URLs, fake files, or HTML fallback pages.
 */
export async function checkApkAvailability(): Promise<ApkReleaseInfo> {
  const envUrl = (import.meta.env.VITE_APK_DOWNLOAD_URL || '').trim();
  const envVersion = (import.meta.env.VITE_APK_VERSION || '').trim();
  const envSize = (import.meta.env.VITE_APK_SIZE || '').trim();
  const envFileName = (import.meta.env.VITE_APK_FILENAME || '').trim();

  let version = envVersion || APK_DEFAULT_VERSION;
  let fileName = envFileName || APK_DEFAULT_FILENAME;
  let configuredSizeLabel = envSize || '';
  let minAndroid = 'Android 8.0+';
  let targetUrl = envUrl || APK_DOWNLOAD_URL;

  // Optional release metadata JSON hosted in /public/downloads/apk-release.json
  try {
    const metaRes = await fetch(APK_META_URL, { cache: 'no-store' });
    const metaType = (metaRes.headers.get('content-type') || '').toLowerCase();
    if (metaRes.ok && metaType.includes('application/json')) {
      const meta = (await metaRes.json()) as ApkMetaJson;
      if (meta.version?.trim()) version = meta.version.trim();
      if (meta.fileName?.trim()) fileName = meta.fileName.trim();
      if (meta.sizeLabel?.trim()) configuredSizeLabel = meta.sizeLabel.trim();
      if (meta.minAndroid?.trim()) minAndroid = meta.minAndroid.trim();
      if (meta.downloadUrl?.trim() && !envUrl) {
        targetUrl = meta.downloadUrl.trim();
      }
    }
  } catch {
    // Metadata file is optional
  }

  // Case 1: Real external HTTPS APK URL (e.g., GitHub Releases, Cloud Storage, Firebase Hosting)
  if (isValidExternalApkUrl(targetUrl)) {
    let resolvedSize = configuredSizeLabel || 'APK Package';
    try {
      const headRes = await fetch(targetUrl, { method: 'HEAD', cache: 'no-store' });
      const ct = (headRes.headers.get('content-type') || '').toLowerCase();
      const len = Number(headRes.headers.get('content-length') || '0');
      if (!headRes.ok || ct.includes('text/html')) {
        return {
          available: false,
          checking: false,
          downloadUrl: '',
          fileName,
          version,
          sizeLabel: 'Coming Soon',
          minAndroid,
          isExternalUrl: true,
        };
      }
      if (len >= MIN_GENUINE_APK_BYTES) {
        resolvedSize = formatFileSize(len);
      }
    } catch {
      // Cross-origin hosts like GitHub Releases may block browser HEAD via CORS;
      // the explicitly configured HTTPS .apk URL remains directly downloadable via <a>.
    }

    return {
      available: true,
      checking: false,
      downloadUrl: targetUrl,
      fileName,
      version,
      sizeLabel: resolvedSize,
      minAndroid,
      isExternalUrl: true,
    };
  }

  // Case 2: Real APK binary hosted directly inside /public/downloads/
  if (isValidLocalApkPath(targetUrl)) {
    const check = await verifyLocalApkBinary(targetUrl);
    if (check.valid) {
      return {
        available: true,
        checking: false,
        downloadUrl: targetUrl,
        fileName,
        version,
        sizeLabel: formatFileSize(check.byteSize),
        minAndroid,
        isExternalUrl: false,
      };
    }
  }

  // No valid APK available yet -> safely show "Coming Soon" with no broken URL
  return {
    available: false,
    checking: false,
    downloadUrl: '',
    fileName,
    version,
    sizeLabel: 'Coming Soon',
    minAndroid,
    isExternalUrl: false,
  };
}
