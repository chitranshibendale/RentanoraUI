export const ACCEPTED_IMAGE_TYPES = Object.freeze([
    'image/jpeg',
    'image/png',
    'image/webp',
]);

const MAX_DIMENSION = 2000;
const TARGET_MAX_BYTES = 1.5 * 1024 * 1024;
const QUALITY_STEPS = [0.82, 0.72, 0.62, 0.52];
const PREFERRED_TYPE = 'image/webp';
const FALLBACK_TYPE = 'image/jpeg';

export const IMAGE_ERRORS = Object.freeze({
    UNSUPPORTED_TYPE: 'UNSUPPORTED_TYPE',
    PROCESS_FAILED: 'PROCESS_FAILED',
});

function imageError(code) {
    const error = new Error(code);
    error.code = code;
    return error;
}

function canvasToBlob(canvas, type, quality) {
    return new Promise(resolve => {
        canvas.toBlob(resolve, type, quality);
    });
}

async function encode(canvas, quality) {
    const webp = await canvasToBlob(canvas, PREFERRED_TYPE, quality);

    if (webp && webp.type === PREFERRED_TYPE) {
        return webp;
    }

    return canvasToBlob(canvas, FALLBACK_TYPE, quality);
}

/**
 * Resizes a photo so its longest side is at most 2000 px and re-encodes it,
 * lowering quality until it is at most about 1.5 MB. Re-encoding through a
 * canvas also removes EXIF metadata such as GPS location.
 */
export default async function compressImage(file) {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        throw imageError(IMAGE_ERRORS.UNSUPPORTED_TYPE);
    }

    let bitmap;

    try {
        bitmap = await createImageBitmap(file, {
            imageOrientation: 'from-image',
        });
    } catch {
        throw imageError(IMAGE_ERRORS.PROCESS_FAILED);
    }

    const scale = Math.min(
        1,
        MAX_DIMENSION / Math.max(bitmap.width, bitmap.height),
    );

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);

    const context = canvas.getContext('2d');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    let blob = null;

    for (const quality of QUALITY_STEPS) {
        blob = await encode(canvas, quality);

        if (!blob) {
            throw imageError(IMAGE_ERRORS.PROCESS_FAILED);
        }

        if (blob.size <= TARGET_MAX_BYTES) {
            break;
        }
    }

    const extension = blob.type === PREFERRED_TYPE ? 'webp' : 'jpg';
    const baseName = file.name.replace(/\.[^.]+$/, '') || 'photo';

    return new File([blob], `${baseName}.${extension}`, {
        type: blob.type,
        lastModified: Date.now(),
    });
}