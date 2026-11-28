import React from 'react';

import {
  Row,
  Col
} from 'react-bootstrap';

import TarjetaEstadistica
  from '../../molecules/admin/TarjetaEstadistica';

import TablaResponsiva
  from '../../molecules/admin/TablaResponsiva';

import {
  dinero
} from '../../../utils/adminFormato';

// Los estados llegan desde Spring Boot en mayúsculas.
const NO_CUENTAN = [
  'CANCELADA',
  'RECHAZADA'
];

function normalizarEstado(estado) {
  return String(estado || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '_');
}

// BoletaResponse usa `detalles`; el catálogo local usa `productos`.
function detallesDe(orden) {
  if (Array.isArray(orden?.detalles)) {
    return orden.detalles;
  }

  if (Array.isArray(orden?.productos)) {
    return orden.productos;
  }

  return [];
}

// Calcula métricas solo a partir de las órdenes recibidas.
export function calcularReportes(ordenes = []) {

  const lista = Array.isArray(ordenes)
    ? ordenes
    : [];

  const validas = lista.filter(
    (orden) =>
      !NO_CUENTAN.includes(
        normalizarEstado(orden.estado)
      )
  );

  const ventas = validas.reduce(
    (total, orden) =>
      total + Number(orden.total || 0),
    0
  );

  const porEstado = lista.reduce(
    (acumulado, orden) => {

      const estado =
        normalizarEstado(orden.estado) ||
        'SIN_ESTADO';

      acumulado[estado] =
        (acumulado[estado] || 0) + 1;

      return acumulado;

    },
    {}
  );

  const vendidos = {};

  validas.forEach((orden) => {
    detallesDe(orden).forEach((detalle) => {

      const clave = String(
        detalle.productoId ||
        detalle.id ||
        detalle.nombreProducto ||
        detalle.nombre ||
        'sin-identificar'
      );

      const nombre =
        detalle.nombreProducto ||
        detalle.nombre ||
        `Producto ${detalle.productoId || ''}`;

      if (!vendidos[clave]) {
        vendidos[clave] = {
          nombre,
          unidades: 0
        };
      }

      vendidos[clave].unidades +=
        Number(detalle.cantidad || 0);

    });
  });

  const masVendidos = Object.values(vendidos)
    .sort((a, b) =>
      b.unidades - a.unidades ||
      String(a.nombre).localeCompare(
        String(b.nombre)
      )
    )
    .slice(0, 5);

  return {
    ventas,
    ticketPromedio:
      validas.length > 0
        ? Math.round(ventas / validas.length)
        : 0,
    porEstado,
    masVendidos,
    cantidadValidas: validas.length
  };
}

function ResumenReportes({ ordenes }) {

  const reportes = calcularReportes(ordenes);

  return (
    <>

      <Row
        className="g-3 mb-4"
      >

        <Col md={4}>
          <TarjetaEstadistica
            titulo="Ventas acumuladas"
            valor={dinero(reportes.ventas)}
            detalle="Sin órdenes canceladas"
            variante="primary"
          />
        </Col>

        <Col md={4}>
          <TarjetaEstadistica
            titulo="Ticket promedio"
            valor={dinero(reportes.ticketPromedio)}
            detalle={`${reportes.cantidadValidas} órdenes válidas`}
          />
        </Col>

        <Col md={4}>
          <TarjetaEstadistica
            titulo="Órdenes"
            valor={Array.isArray(ordenes) ? ordenes.length : 0}
            variante="success"
          />
        </Col>

      </Row>

      <Row
        className="g-3"
      >

        <Col lg={6}>

          <h2 className="h6">
            Órdenes por estado
          </h2>

          <TablaResponsiva
            hover={false}
            encabezados={[
              'Estado',
              {
                texto: 'Cantidad',
                className: 'text-end'
              }
            ]}
            vacio={
              Object.keys(reportes.porEstado).length === 0
            }
            mensajeVacio="Aún no hay órdenes."
          >
            {Object.entries(reportes.porEstado).map(
              ([estado, cantidad]) => (
                <tr key={estado}>
                  <td>{estado}</td>
                  <td className="text-end">
                    {cantidad}
                  </td>
                </tr>
              )
            )}
          </TablaResponsiva>

        </Col>

        <Col lg={6}>

          <h2 className="h6">
            Productos más vendidos
          </h2>

          <TablaResponsiva
            hover={false}
            encabezados={[
              'Producto',
              {
                texto: 'Unidades',
                className: 'text-end'
              }
            ]}
            vacio={reportes.masVendidos.length === 0}
            mensajeVacio="Aún no hay ventas."
          >
            {reportes.masVendidos.map((producto) => (
              <tr key={producto.nombre}>
                <td>{producto.nombre}</td>
                <td className="text-end">
                  {producto.unidades}
                </td>
              </tr>
            ))}
          </TablaResponsiva>

        </Col>

      </Row>

    </>
  );
}

export default ResumenReportes;
