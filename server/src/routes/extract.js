import express from 'express';
import { orchestrateExtraction } from '../extractor/index.js';
import { Address6, Address4 } from 'ip-address';

const router = express.Router();

// Simple in-memory cache
const cache = new Map();
const CACHE_TTL = 3600 * 1000; // 1 hour

const isPrivateIP = (host) => {
  try {
    if (host === 'localhost' || host === '127.0.0.1') return true;
    if (new Address4(host).isPrivate()) return true;
    if (new Address6(host).isPrivate()) return true;
    return false;
  } catch (e) {
    // If not a valid IP, assume it's a hostname and we'll let Puppeteer handle resolution
    // but a real production app would resolve it here to prevent SSRF.
    return false;
  }
};

router.post('/', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  // URL Validation
  try {
    const parsedUrl = new URL(url.startsWith('http') ? url : `https://${url}`);
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return res.status(400).json({ error: 'Only HTTP and HTTPS protocols are allowed' });
    }
    
    if (isPrivateIP(parsedUrl.hostname)) {
      return res.status(400).json({ error: 'Access to internal or private addresses is forbidden' });
    }

    const targetUrl = parsedUrl.toString();

    // Check Cache
    const cached = cache.get(targetUrl);
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
      console.log(`Cache hit for: ${targetUrl}`);
      return res.json(cached.data);
    }

    console.log(`Starting extraction for: ${targetUrl}`);
    const results = await orchestrateExtraction(targetUrl);
    
    // Save to Cache
    cache.set(targetUrl, {
      timestamp: Date.now(),
      data: results
    });

    res.json(results);
  } catch (error) {
    console.error('Extraction failed:', error);
    
    // Error Mapping
    if (error.message.includes('Timeout')) {
      return res.status(408).json({ 
        error: 'timeout',
        message: 'This site took too long to analyze. It may be blocking automated access or loading too slowly.' 
      });
    }
    
    if (error.message.includes('403') || error.message.includes('blocked')) {
      return res.status(403).json({ 
        error: 'blocked', 
        message: 'This site blocked our analyzer. This sometimes happens with sites that use aggressive bot protection.' 
      });
    }

    if (error.message.includes('Failed to load page')) {
      return res.status(404).json({ 
        error: 'resolver',
        message: 'Target URL could not be resolved or returned an error' 
      });
    }

    res.status(500).json({ 
      error: 'internal',
      message: 'An internal error occurred during extraction', 
      details: error.message 
    });
  }
});

export default router;
