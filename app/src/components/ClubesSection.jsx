import { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

function ClubesSection() {
  const [clubes, setClubes] = useState([]);
  const [clubSeleccionado, setClubSeleccionado] = useState(null);

  const [cargandoLista, setCargandoLista] = useState(true);
  const [errorLista, setErrorLista] = useState(null);

  const [cargandoDetalle, setCargandoDetalle] = useState(false);
  const [errorDetalle, setErrorDetalle] = useState(null);

  useEffect(() => {
    const obtenerClubes = async () => {
      try {
        setCargandoLista(true);
        setErrorLista(null);
        const respuesta = await api.get('/clubes');
        setClubes(respuesta.data);
      } catch (error) {
        console.error(error);
        setErrorLista('No se pudo obtener la lista de clubes. Intente nuevamente más tarde.');
      } finally {
        setCargandoLista(false);
      }
    };

    obtenerClubes();
  }, []);

  const seleccionarClub = async (id) => {
    try {
      setCargandoDetalle(true);
      setErrorDetalle(null);
      const respuesta = await api.get(`/clubes/${id}`);
      setClubSeleccionado(respuesta.data);
    } catch (error) {
      console.error(error);
      setErrorDetalle('No se pudo obtener el detalle del club seleccionado.');
      setClubSeleccionado(null);
    } finally {
      setCargandoDetalle(false);
    }
  };

  return (
    <section className="seccion">
      <h2>Clubes / Polideportivos</h2>

      <div className="contenedor-seccion">
        <div className="lista">
          {cargandoLista && <p className="estado">Cargando clubes...</p>}
          {errorLista && <p className="estado error">{errorLista}</p>}
          {!cargandoLista && !errorLista && clubes.length === 0 && (
            <p className="estado">No hay clubes registrados.</p>
          )}

          <ul>
            {clubes.map((club) => (
              <li
                key={club.id}
                className={clubSeleccionado?.id === club.id ? 'item activo' : 'item'}
                onClick={() => seleccionarClub(club.id)}
              >
                <strong>{club.nombre}</strong>
                <span>{club.disciplinaPrincipal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="detalle">
          {cargandoDetalle && <p className="estado">Cargando detalle del club...</p>}
          {errorDetalle && <p className="estado error">{errorDetalle}</p>}

          {!cargandoDetalle && !errorDetalle && !clubSeleccionado && (
            <p className="estado">Seleccioná un club de la lista para ver su ficha técnica.</p>
          )}

          {!cargandoDetalle && !errorDetalle && clubSeleccionado && (
            <div className="ficha">
              {clubSeleccionado.urlImagenLogo && (
                <img
                  src={clubSeleccionado.urlImagenLogo}
                  alt={`Logo de ${clubSeleccionado.nombre}`}
                  className="imagen-ficha"
                />
              )}
              <h3>{clubSeleccionado.nombre}</h3>
              <p><strong>Disciplina principal:</strong> {clubSeleccionado.disciplinaPrincipal}</p>
              <p><strong>Dirección:</strong> {clubSeleccionado.direccion}</p>
              <p><strong>Teléfono de contacto:</strong> {clubSeleccionado.telefonoContacto}</p>
              <p><strong>Capacidad de socios:</strong> {clubSeleccionado.capacidadSocios}</p>
              {clubSeleccionado.historiaResumida && (
                <p><strong>Historia:</strong> {clubSeleccionado.historiaResumida}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ClubesSection;
