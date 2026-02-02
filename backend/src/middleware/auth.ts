import { Request, Response, NextFunction } from 'express';

/**
 * Middleware to validate API key from client
 * For now, this just checks if the server has the Anthropic key configured
 * In production, you might want to add client-side API key validation
 */
export function validateApiKey(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Check if Anthropic API key is configured
  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(500).json({
      error: 'Server configuration error',
      details: 'API key not configured on server',
    });
    return;
  }

  // Optional: Check for client API key if you want to restrict access
  // const clientApiKey = req.headers['x-api-key'];
  // if (!clientApiKey || clientApiKey !== process.env.CLIENT_API_KEY) {
  //   res.status(401).json({ error: 'Unauthorized', details: 'Invalid API key' });
  //   return;
  // }

  next();
}

/**
 * Optional: Rate limit by API key
 */
export function rateLimitByKey(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Implement per-key rate limiting if needed
  next();
}
