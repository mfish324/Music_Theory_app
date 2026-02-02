import { Router, Request, Response, NextFunction } from 'express';
import { analyzeSheetMusic, explainKeySignature } from '../services/claudeService';
import { validateApiKey } from '../middleware/auth';
import { AnalysisOptions } from '../types';

const router = Router();

// POST /api/analysis/analyze
router.post(
  '/analyze',
  validateApiKey,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { imageBase64, options } = req.body as {
        imageBase64: string;
        options?: AnalysisOptions;
      };

      if (!imageBase64) {
        return res.status(400).json({
          error: 'Image data is required',
          details: 'Please provide base64-encoded image data in the imageBase64 field',
        });
      }

      // Validate image format (basic check)
      if (!isValidBase64Image(imageBase64)) {
        return res.status(400).json({
          error: 'Invalid image format',
          details: 'Image must be a valid base64-encoded JPEG or PNG',
        });
      }

      console.log('Analyzing sheet music...');
      const result = await analyzeSheetMusic(imageBase64, options);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/analysis/explain-key
router.post(
  '/explain-key',
  validateApiKey,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { key, context } = req.body as {
        key: string;
        context?: string;
      };

      if (!key) {
        return res.status(400).json({
          error: 'Key is required',
          details: 'Please provide a key signature to explain (e.g., "C major", "A minor")',
        });
      }

      const explanation = await explainKeySignature(key, context);

      res.json({
        success: true,
        data: { explanation },
      });
    } catch (error) {
      next(error);
    }
  }
);

// Helper function to validate base64 image
function isValidBase64Image(base64: string): boolean {
  // Check if it starts with data URI scheme or is raw base64
  if (base64.startsWith('data:image/')) {
    return true;
  }

  // Check if it's valid base64 (basic check)
  try {
    // Remove any whitespace
    const cleaned = base64.replace(/\s/g, '');
    // Check if it's a valid base64 string
    return /^[A-Za-z0-9+/]+=*$/.test(cleaned) && cleaned.length > 100;
  } catch {
    return false;
  }
}

export default router;
