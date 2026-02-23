// PR routes for in-memory pull request CRUD.
const express = require('express');
const prController = require('../controllers/prController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.use(authMiddleware);

router.get('/', prController.getPRs);
router.get('/:id', prController.getPRById);
router.post(
  '/',
  validateRequest(['repoId', 'title', 'author', 'targetBranch', 'sourceBranch']),
  prController.createPR
);
router.put('/:id', prController.updatePR);
router.delete('/:id', prController.deletePR);

module.exports = router;
