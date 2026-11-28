
import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import Button from '../atoms/Button';
import Price from '../atoms/Price';
import ProductImage from '../atoms/ProductImage';
import Badge from '../atoms/Badge';

import {
  categoriaProducto
} from '../../utils/categoriaProducto';

function ProductCard({ producto, onAgregar }) {
  const categoria = categoriaProducto(producto);

  const stock = Number(producto.stock ?? 0);

  return (
    <Card className="h-100 shadow-sm">
      <ProductImage
        src={producto.imagen}
        alt={producto.nombre}
      />

      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          {categoria && (
            <Badge bg="secondary">
              {categoria}
            </Badge>
          )}

          {producto.oferta && (
            <Badge bg="danger">
              Oferta
            </Badge>
          )}
        </div>

        <Card.Title>
          {producto.nombre}
        </Card.Title>

        <Card.Text>
          {producto.descripcion}
        </Card.Text>

        <div className="mt-auto">
          <Price value={producto.precio} />

          <p className="text-muted mt-2">
            Stock: {stock}
          </p>

          <Button
            variant="dark"
            className="w-100"
            onClick={() => {
              if (typeof onAgregar === 'function') {
                onAgregar(producto);
              }
            }}
            disabled={stock <= 0}
          >
            Agregar al carrito
          </Button>

          <Link
            to={`/productos/${producto.id}`}
            className="btn btn-outline-secondary w-100 mt-2"
          >
            Ver detalles
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
