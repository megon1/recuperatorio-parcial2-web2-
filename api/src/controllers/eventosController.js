const { Evento } = require('../models');

// GET /api/eventos -> colección completa de eventos
const getEventos = async (req, res) => {
  try {
    const eventos = await Evento.findAll();
    return res.status(200).json(eventos);
  } catch (error) {
    console.error('Error al obtener eventos:', error);
    return res.status(500).json({ mensaje: 'Error interno al obtener los eventos.' });
  }
};

// GET /api/eventos/:id -> detalle de un evento puntual
const getEventoById = async (req, res) => {
  try {
    const { id } = req.params;
    const evento = await Evento.findByPk(id);

    if (!evento) {
      return res.status(404).json({ mensaje: `No se encontró el evento con id ${id}.` });
    }

    return res.status(200).json(evento);
  } catch (error) {
    console.error('Error al obtener el evento:', error);
    return res.status(500).json({ mensaje: 'Error interno al obtener el evento.' });
  }
};

module.exports = {
  getEventos,
  getEventoById,
};
