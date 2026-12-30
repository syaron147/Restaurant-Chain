import express from 'express';
import { register, login } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Protected route
router.get('/me', authenticateToken, (req, res) => {
  res.status(200).json({
    message: 'Authenticated successfully!',
    user: req.user
  });
});

// Super Admin access test
/*nrouter.get(
  '/admin-test',
  authenticateToken,
  authorizeRoles('SUPER_ADMIN'),
  (req, res) => {
    res.json({
      message: 'Super Admin access granted!'
    });
  }
);*/

export default router;