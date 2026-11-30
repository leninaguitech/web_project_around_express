const express = require('express');
const usersRouter = require('./routes/users');
const cardsRouter = require('./routes/cards');

const { PORT = 3000 } = process.env;

const app = express();

app.use('/users', usersRouter);
app.use('/cards', cardsRouter);

// Cualquier dirección que no existe (incluido localhost:3000/) cae aquí.
app.use((request, response) => {
  response.status(404).send({ message: 'Recurso solicitado no encontrado' });
});

// Express reconoce un manejador de errores por sus 4 parámetros.
// eslint-disable-next-line no-unused-vars
app.use((error, request, response, next) => {
  console.error(error);
  response
    .status(500)
    .send({ message: 'Ha ocurrido un error en el servidor' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
