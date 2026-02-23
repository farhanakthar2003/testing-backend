// Repository routes for metadata and risk summary endpoints.
const express = require('express');
const repoController = require('../controllers/repoController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateRequest = require('../middlewares/validateRequest');

const router = express.Router();

router.use(authMiddleware);
router.get('/', repoController.getRepos);
router.get('/:id/risk-summary', repoController.getRepoRiskSummary);
router.get('/:id', repoController.getRepoById);
router.post('/', validateRequest(['name', 'owner']), repoController.addRepo);

module.exports = router;
