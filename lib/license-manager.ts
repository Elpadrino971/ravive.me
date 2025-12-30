/**
 * License management for Ravive.me
 * Handles free tier limits and paid licenses
 */

export type LicenseTier = 'free' | 'basic' | 'lifetime';

export interface License {
  tier: LicenseTier;
  documentsProcessed: number;
  documentsLimit: number;
  licenseKey?: string;
  purchaseDate?: string;
  expiryDate?: string;
}

const STORAGE_KEY = 'ravive_license';
const FREE_LIMIT = 1;
const BASIC_LIMIT = 10;

export class LicenseManager {
  private static instance: LicenseManager;
  private license: License;

  private constructor() {
    this.license = this.loadLicense();
  }

  static getInstance(): LicenseManager {
    if (!LicenseManager.instance) {
      LicenseManager.instance = new LicenseManager();
    }
    return LicenseManager.instance;
  }

  /**
   * Load license from localStorage
   */
  private loadLicense(): License {
    if (typeof window === 'undefined') {
      return this.getDefaultLicense();
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading license:', error);
    }

    return this.getDefaultLicense();
  }

  /**
   * Save license to localStorage
   */
  private saveLicense(): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.license));
    } catch (error) {
      console.error('Error saving license:', error);
    }
  }

  /**
   * Get default free license
   */
  private getDefaultLicense(): License {
    return {
      tier: 'free',
      documentsProcessed: 0,
      documentsLimit: FREE_LIMIT,
    };
  }

  /**
   * Get current license
   */
  getLicense(): License {
    return { ...this.license };
  }

  /**
   * Check if user can process a document
   */
  canProcess(): boolean {
    if (this.license.tier === 'lifetime') {
      return true;
    }

    return this.license.documentsProcessed < this.license.documentsLimit;
  }

  /**
   * Get remaining documents
   */
  getRemainingDocuments(): number {
    if (this.license.tier === 'lifetime') {
      return Infinity;
    }

    return Math.max(0, this.license.documentsLimit - this.license.documentsProcessed);
  }

  /**
   * Check if watermark should be added
   */
  shouldAddWatermark(): boolean {
    return this.license.tier === 'free';
  }

  /**
   * Increment processed documents counter
   */
  incrementProcessed(): void {
    if (this.license.tier !== 'lifetime') {
      this.license.documentsProcessed++;
      this.saveLicense();
    }
  }

  /**
   * Activate a license key
   */
  activateLicense(licenseKey: string, tier: LicenseTier): boolean {
    // In a real app, this would verify the key with a backend
    // For MVP, we'll do basic validation

    if (!licenseKey || licenseKey.length < 10) {
      return false;
    }

    const now = new Date().toISOString();

    if (tier === 'basic') {
      this.license = {
        tier: 'basic',
        documentsProcessed: 0,
        documentsLimit: BASIC_LIMIT,
        licenseKey,
        purchaseDate: now,
      };
    } else if (tier === 'lifetime') {
      this.license = {
        tier: 'lifetime',
        documentsProcessed: 0,
        documentsLimit: Infinity,
        licenseKey,
        purchaseDate: now,
      };
    }

    this.saveLicense();
    return true;
  }

  /**
   * Reset license (for testing)
   */
  reset(): void {
    this.license = this.getDefaultLicense();
    this.saveLicense();
  }

  /**
   * Get tier display name
   */
  getTierDisplayName(): string {
    switch (this.license.tier) {
      case 'free':
        return 'Gratuit';
      case 'basic':
        return 'Basic';
      case 'lifetime':
        return 'Lifetime';
      default:
        return 'Unknown';
    }
  }
}

// Export singleton instance
export const licenseManager = typeof window !== 'undefined' ? LicenseManager.getInstance() : null;
