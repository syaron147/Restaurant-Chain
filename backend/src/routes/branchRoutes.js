
import express from 'express';
import { createBranch, getAllBranches,updateBranch} from '../controllers/branchController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Only Super Admin can create branches
router.post(
  '/',
  authenticateToken,
  authorizeRoles('SUPER_ADMIN'),
  createBranch
);
// Only Super Admin can view all branches
router.get(
  '/',
  authenticateToken,
  authorizeRoles('SUPER_ADMIN'),
  getAllBranches
);
// Only Super Admin can update branches
router.put(
  '/:id',
  authenticateToken,
  authorizeRoles('SUPER_ADMIN'),
  updateBranch
);

export default router;
