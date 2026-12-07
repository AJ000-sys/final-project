import { Router } from 'express';
import passport from 'passport';
import { me, logout } from '../controllers/authController.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();
const clientUrl = process.env.CLIENT_URL || '';

router.get('/github', passport.authenticate('github'));

router.get(
    '/github/callback',
    passport.authenticate('github', { failureRedirect: clientUrl + '/login?error=github' }),
    (req, res) => res.redirect(clientUrl + '/')
);

router.post('/logout', logout);
router.get('/me', ensureAuth, me);

export default router;