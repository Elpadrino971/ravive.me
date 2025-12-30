/**
 * Image restoration utilities using Canvas API
 */

export type RestorationType = 'auto' | 'document' | 'photo' | 'sepia';

export interface ProcessingOptions {
  type: RestorationType;
  brightness?: number;
  contrast?: number;
  sharpness?: number;
  denoise?: boolean;
  addWatermark?: boolean;
}

export class ImageProcessor {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true })!;
  }

  /**
   * Load an image from a file
   */
  async loadImage(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Restore an image based on the specified options
   */
  async restore(file: File, options: ProcessingOptions = { type: 'auto' }): Promise<Blob> {
    const img = await this.loadImage(file);

    // Set canvas dimensions
    this.canvas.width = img.width;
    this.canvas.height = img.height;

    // Draw original image
    this.ctx.drawImage(img, 0, 0);

    // Get image data
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);

    // Apply restoration based on type
    switch (options.type) {
      case 'document':
        this.enhanceDocument(imageData, options);
        break;
      case 'photo':
        this.enhancePhoto(imageData, options);
        break;
      case 'sepia':
        this.enhanceSepia(imageData, options);
        break;
      default:
        this.autoEnhance(imageData, options);
    }

    // Put processed image back
    this.ctx.putImageData(imageData, 0, 0);

    // Add watermark if requested
    if (options.addWatermark) {
      this.addWatermark();
    }

    // Convert to blob
    return new Promise((resolve, reject) => {
      this.canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to create blob'));
      }, 'image/png', 1.0);
    });
  }

  /**
   * Auto enhancement - analyzes and applies best settings
   */
  private autoEnhance(imageData: ImageData, options: ProcessingOptions) {
    this.adjustBrightness(imageData, options.brightness ?? 10);
    this.adjustContrast(imageData, options.contrast ?? 20);
    this.denoise(imageData);
    this.sharpen(imageData);
  }

  /**
   * Document enhancement - optimized for text documents
   */
  private enhanceDocument(imageData: ImageData, options: ProcessingOptions) {
    // Increase contrast for better text readability
    this.adjustContrast(imageData, options.contrast ?? 40);
    this.adjustBrightness(imageData, options.brightness ?? 15);
    this.denoise(imageData);
    this.sharpen(imageData);
  }

  /**
   * Photo enhancement - optimized for photographs
   */
  private enhancePhoto(imageData: ImageData, options: ProcessingOptions) {
    this.adjustBrightness(imageData, options.brightness ?? 5);
    this.adjustContrast(imageData, options.contrast ?? 15);
    this.denoise(imageData);
    this.colorCorrection(imageData);
  }

  /**
   * Sepia/vintage photo enhancement
   */
  private enhanceSepia(imageData: ImageData, options: ProcessingOptions) {
    this.denoise(imageData);
    this.colorCorrection(imageData);
    this.adjustBrightness(imageData, options.brightness ?? 10);
  }

  /**
   * Adjust brightness
   */
  private adjustBrightness(imageData: ImageData, value: number) {
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      data[i] += value;     // R
      data[i + 1] += value; // G
      data[i + 2] += value; // B
    }
  }

  /**
   * Adjust contrast
   */
  private adjustContrast(imageData: ImageData, value: number) {
    const factor = (259 * (value + 255)) / (255 * (259 - value));
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      data[i] = factor * (data[i] - 128) + 128;       // R
      data[i + 1] = factor * (data[i + 1] - 128) + 128; // G
      data[i + 2] = factor * (data[i + 2] - 128) + 128; // B
    }
  }

  /**
   * Basic denoising using median filter
   */
  private denoise(imageData: ImageData) {
    // Simple noise reduction by averaging neighboring pixels
    const data = imageData.data;
    const width = imageData.width;
    const tempData = new Uint8ClampedArray(data);

    for (let y = 1; y < imageData.height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;

        for (let c = 0; c < 3; c++) {
          const values = [];
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const neighborIdx = ((y + dy) * width + (x + dx)) * 4 + c;
              values.push(tempData[neighborIdx]);
            }
          }
          values.sort((a, b) => a - b);
          data[idx + c] = values[4]; // Median value
        }
      }
    }
  }

  /**
   * Sharpen the image
   */
  private sharpen(imageData: ImageData) {
    const data = imageData.data;
    const width = imageData.width;
    const tempData = new Uint8ClampedArray(data);

    // Sharpening kernel
    const kernel = [
      0, -1, 0,
      -1, 5, -1,
      0, -1, 0
    ];

    for (let y = 1; y < imageData.height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              const idx = ((y + ky) * width + (x + kx)) * 4 + c;
              const kernelIdx = (ky + 1) * 3 + (kx + 1);
              sum += tempData[idx] * kernel[kernelIdx];
            }
          }
          const idx = (y * width + x) * 4 + c;
          data[idx] = Math.max(0, Math.min(255, sum));
        }
      }
    }
  }

  /**
   * Basic color correction
   */
  private colorCorrection(imageData: ImageData) {
    const data = imageData.data;

    // Calculate average RGB values
    let avgR = 0, avgG = 0, avgB = 0;
    const pixels = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {
      avgR += data[i];
      avgG += data[i + 1];
      avgB += data[i + 2];
    }

    avgR /= pixels;
    avgG /= pixels;
    avgB /= pixels;

    const gray = (avgR + avgG + avgB) / 3;

    // Adjust each channel towards gray average
    for (let i = 0; i < data.length; i += 4) {
      data[i] += (gray - avgR) * 0.5;
      data[i + 1] += (gray - avgG) * 0.5;
      data[i + 2] += (gray - avgB) * 0.5;
    }
  }

  /**
   * Add watermark to the image
   */
  private addWatermark() {
    const width = this.canvas.width;
    const height = this.canvas.height;

    // Semi-transparent overlay at the bottom
    const overlayHeight = Math.max(50, height * 0.08);
    const gradient = this.ctx.createLinearGradient(0, height - overlayHeight, 0, height);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, height - overlayHeight, width, overlayHeight);

    // Watermark text
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    const fontSize = Math.max(16, height * 0.03);
    this.ctx.font = `bold ${fontSize}px Arial, sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText('✨ Restauré avec Ravive.me', width / 2, height - overlayHeight / 2);

    // Diagonal watermark in the center (subtle)
    this.ctx.save();
    this.ctx.translate(width / 2, height / 2);
    this.ctx.rotate(-Math.PI / 6); // -30 degrees
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    const centerFontSize = Math.max(24, height * 0.06);
    this.ctx.font = `bold ${centerFontSize}px Arial, sans-serif`;
    this.ctx.fillText('RAVIVE.ME', 0, 0);
    this.ctx.restore();
  }

  /**
   * Get canvas as data URL
   */
  getDataURL(): string {
    return this.canvas.toDataURL('image/png');
  }

  /**
   * Clean up resources
   */
  destroy() {
    this.canvas.width = 0;
    this.canvas.height = 0;
  }
}
