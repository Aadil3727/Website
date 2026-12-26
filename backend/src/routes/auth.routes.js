import { Router } from 'express';
import { createAuthToken, requireAdmin, verifyAdminCredentials } from '../middleware/auth.js';

const router = Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }

  if (!verifyAdminCredentials(email, password)) {
    return res.status(401).json({ success: false, error: 'Invalid admin email or password.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const token = createAuthToken(normalizedEmail);
  return res.json({
    success: true,
    token,
    admin: { email: normalizedEmail, role: 'admin' },
  });
});

router.get('/me', requireAdmin, (req, res) => {
  return res.json({
    success: true,
    admin: { email: req.admin.email, role: req.admin.role },
  });
});

export default router;
