import React from 'react';

import {
  render,
  screen
} from '@testing-library/react';

import {
  calcularReportes
} from '../components/organisms/admin/ResumenReportes';

import ResumenReportes
  from '../components/organisms/admin/ResumenReportes';

import {
  categoriaProducto
} from '../utils/categoriaProducto';

import {
  validarLongitudPassword
} from '../utils/validarPassword';

// ==========================================
// FIXTURE DE PRUEBA (NO DATOS REALES)
// ==========================================
// Tres órdenes válidas suman 442.170.
// La cancelada se excluye del total y del ticket.

const ordenesDePrueba = [
  {
    id: 101,
    estado: 'CONFIRMADA',
    total: 150000,
    detalles: [
      {
        productoId: 1,
        nombreProducto: 'Dark Cedar',
        cantidad: 2
      }
    ]
  },
  {
    id: 102,
    estado: 'ENTREGADA',
    total: 120000,
    detalles: [
      {
        productoId: 2,
        nombreProducto: 'Velvet Bloom',
        cantidad: 1
      }
    ]
  },
  {
    id: 103,
    estado: 'ENVIADA',
    total: 172170,
    detalles: [
      {
        productoId: 1,
        nombreProducto: 'Dark Cedar',
        cantidad: 2
      },
      {
        productoId: 2,
        nombreProducto: 'Velvet Bloom',
        cantidad: 1
      }
    ]
  },
  {
    id: 104,
    estado: ' Cancelada ',
    total: 99999,
    detalles: [
      {
        productoId: 1,
        nombreProducto: 'Dark Cedar',
        cantidad: 10
      }
    ]
  }
];

describe(
  'Reportes, categorías y validación de contraseña',
  () => {

    it(
      'calcularReportes excluye canceladas y calcula ventas, ticket y más vendidos',
      () => {

        const reportes =
          calcularReportes(ordenesDePrueba);

        expect(reportes.ventas).toBe(442170);
        expect(reportes.cantidadValidas).toBe(3);
        expect(reportes.ticketPromedio).toBe(
          147390
        );

        expect(
          reportes.porEstado.CANCELADA
        ).toBe(1);

        expect(
          reportes.masVendidos[0].nombre
        ).toBe('Dark Cedar');

        expect(
          reportes.masVendidos[0].unidades
        ).toBe(4);

        expect(
          reportes.masVendidos[1].unidades
        ).toBe(2);

      }
    );

    it(
      'ResumenReportes muestra el total y el ticket de la fixture',
      () => {

        render(
          <ResumenReportes
            ordenes={ordenesDePrueba}
          />
        );

        expect(
          screen.getByText(/442\.170/)
        ).toBeTruthy();

        expect(
          screen.getByText(/147\.390/)
        ).toBeTruthy();

      }
    );

    it(
      'categoriaProducto prefiere categoriaNombre y conserva categoria',
      () => {

        expect(
          categoriaProducto({
            categoriaNombre: 'Hombre',
            categoria: 'Valor antiguo'
          })
        ).toBe('Hombre');

        expect(
          categoriaProducto({
            categoria: 'Mujer'
          })
        ).toBe('Mujer');

        expect(
          categoriaProducto({})
        ).toBe('');

      }
    );

    it(
      'validarLongitudPassword acepta de 8 a 72 caracteres',
      () => {

        expect(
          validarLongitudPassword('')
        ).toContain('obligatoria');

        expect(
          validarLongitudPassword('1234567')
        ).toContain('8 y 72');

        expect(
          validarLongitudPassword('12345678')
        ).toBeNull();

        expect(
          validarLongitudPassword('a'.repeat(72))
        ).toBeNull();

        expect(
          validarLongitudPassword('a'.repeat(73))
        ).toContain('8 y 72');

      }
    );

  }
);
