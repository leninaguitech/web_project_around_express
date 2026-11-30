const fs = require('fs');
const path = require('path');
const router = require('express').Router();

const cardsFilePath = path.join(__dirname, '..', 'data', 'cards.json');

function getCards(request, response, next) {
  fs.readFile(cardsFilePath, { encoding: 'utf8' }, (readError, fileContent) => {
    if (readError) {
      next(readError);
      return;
    }

    let cards;
    try {
      cards = JSON.parse(fileContent);
    } catch (parseError) {
      next(parseError);
      return;
    }

    response.send(cards);
  });
}

router.get('/', getCards);

module.exports = router;
