const fs = require('fs');
const path = require('path');
const router = require('express').Router();

const usersFilePath = path.join(__dirname, '..', 'data', 'users.json');

function readUsers(callback) {
  fs.readFile(usersFilePath, { encoding: 'utf8' }, (readError, fileContent) => {
    if (readError) {
      callback(readError);
      return;
    }

    let users;
    try {
      users = JSON.parse(fileContent);
    } catch (parseError) {
      callback(parseError);
      return;
    }

    callback(null, users);
  });
}

function getUsers(request, response, next) {
  readUsers((error, users) => {
    if (error) {
      next(error);
      return;
    }

    response.send(users);
  });
}

function getUserById(request, response, next) {
  readUsers((error, users) => {
    if (error) {
      next(error);
      return;
    }

    const user = users.find((item) => item._id === request.params.id);

    if (!user) {
      response.status(404).send({ message: 'ID de usuario no encontrado' });
      return;
    }

    response.send(user);
  });
}

router.get('/', getUsers);
router.get('/:id', getUserById);

module.exports = router;
