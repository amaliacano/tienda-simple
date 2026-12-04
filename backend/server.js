import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

const productos = [
  { id: 1, nombre: "Auriculares Inalámbricos", precio: 45000, descripcion: "Con cancelación de ruido activa." },
  { id: 2, nombre: "Teclado Mecánico", precio: 62000, descripcion: "Switches rojos y luces RGB." },
  { id: 3, nombre: "Mouse Ergonómico", precio: 28000, descripcion: "Diseño vertical para evitar fatiga." },
  { id: 4, nombre: "Monitor 24 pulgadas", precio: 155000, descripcion: "Panel IPS con 75Hz de tasa de refresco." },
  { id: 5, nombre: "Silla de Oficina", precio: 190000, descripcion: "Soporte lumbar ajustable y tela transpirable." }
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});