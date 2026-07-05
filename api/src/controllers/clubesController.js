const { Club } = require('../models');

// GET /api/clubes -> colección completa de clubes
const getClubes = async (req, res) => {
  try {
    const clubes = await Club.findAll();
    return res.status(200).json(clubes);
  } catch (error) {
    console.error('Error al obtener clubes:', error);
    return res.status(500).json({ mensaje: 'Error interno al obtener los clubes.' });
  }
};

// GET /api/clubes/:id -> detalle de un club puntual
const getClubById = async (req, res) => {
  try {
    const { id } = req.params;
    const club = await Club.findByPk(id);

    if (!club) {
      return res.status(404).json({ mensaje: `No se encontró el club con id ${id}.` });
    }

    return res.status(200).json(club);
  } catch (error) {
    console.error('Error al obtener el club:', error);
    return res.status(500).json({ mensaje: 'Error interno al obtener el club.' });
  }
};

module.exports = {
  getClubes,
  getClubById,
};
