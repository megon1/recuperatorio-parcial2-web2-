const { Router } = require('express');
const { getClubes, getClubById } = require('../controllers/clubesController');

const router = Router();

router.get('/', getClubes);
router.get('/:id', getClubById);

module.exports = router;
