import { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

function formatearFecha(fecha) {
  if (!fecha) return '';
  const date = new Date(fecha);
  return date.toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' });
}

function formatearCosto(costo) {
  if (costo === undefined || costo === null) return '';
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(costo);
}

function EventosSection() {
  const [eventos, setEventos] = useState([]);
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);

  const [cargandoLista, setCargandoLista] = useState(true);
  const [errorLista, setErrorLista] = useState(null);

  const [cargandoDetalle, setCargandoDetalle] = useState(false);
  const [errorDetalle, setErrorDetalle] = useState(null);

  useEffect(() => {
    const obtenerEventos = async () => {
      try {
        setCargandoLista(true);
        setErrorLista(null);
        const respuesta = await api.get('/eventos');
        setEventos(respuesta.data);
      } catch (error) {
        console.error(error);
        setErrorLista('No se pudo obtener la lista de eventos. Intente nuevamente más tarde.');
      } finally {
        setCargandoLista(false);
      }
    };

    obtenerEventos();
  }, []);

  const seleccionarEvento = async (id) => {
    try {
      setCargandoDetalle(true);
      setErrorDetalle(null);
      const respuesta = await api.get(`/eventos/${id}`);
      setEventoSeleccionado(respuesta.data);
    } catch (error) {
      console.error(error);
      setErrorDetalle('No se pudo obtener el detalle del evento seleccionado.');
      setEventoSeleccionado(null);
    } finally {
      setCargandoDetalle(false);
    }
  };

  return (
    <section className="seccion">
      <h2>Eventos Deportivos</h2>

      <div className="contenedor-seccion">
        <div className="lista">
          {cargandoLista && <p className="estado">Cargando eventos...</p>}
          {errorLista && <p className="estado error">{errorLista}</p>}
          {!cargandoLista && !errorLista && eventos.length === 0 && (
            <p className="estado">No hay eventos registrados.</p>
          )}

          <ul>
            {eventos.map((evento) => (
              <li
                key={evento.id}
                className={eventoSeleccionado?.id === evento.id ? 'item activo' : 'item'}
                onClick={() => seleccionarEvento(evento.id)}
              >
                <strong>{evento.titulo}</strong>
                <span>{formatearCosto(evento.costoInscripcion)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="detalle">
          {cargandoDetalle && <p className="estado">Cargando detalle del evento...</p>}
          {errorDetalle && <p className="estado error">{errorDetalle}</p>}

          {!cargandoDetalle && !errorDetalle && !eventoSeleccionado && (
            <p className="estado">Seleccioná un evento de la lista para ver su ficha técnica.</p>
          )}

          {!cargandoDetalle && !errorDetalle && eventoSeleccionado && (
            <div className="ficha">
              {eventoSeleccionado.urlImagenBanner && (
                <img
                  src={eventoSeleccionado.urlImagenBanner}
                  alt={`Banner de ${eventoSeleccionado.titulo}`}
                  className="imagen-ficha"
                />
              )}
              <h3>{eventoSeleccionado.titulo}</h3>
              <p><strong>Organiza:</strong> {eventoSeleccionado.encargadoOrganizacion}</p>
              <p><strong>Fecha:</strong> {formatearFecha(eventoSeleccionado.fechaCelebracion)}</p>
              <p><strong>Costo de inscripción:</strong> {formatearCosto(eventoSeleccionado.costoInscripcion)}</p>
              <p><strong>Lugar/Sede:</strong> {eventoSeleccionado.lugarSede}</p>
              {eventoSeleccionado.reglamentoOpcional && (
                <p><strong>Reglamento:</strong> {eventoSeleccionado.reglamentoOpcional}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default EventosSection;
