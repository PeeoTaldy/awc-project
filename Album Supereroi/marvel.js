//funzioni per scaricare i personaggi nella cache e aggiungere le carte nel local storage
async function getFromMarvel(url, query){
  var MD5 = function(d){var r = M(V(Y(X(d),8*d.length)));return r.toLowerCase()};function M(d){for(var _,m="0123456789ABCDEF",f="",r=0;r<d.length;r++)_=d.charCodeAt(r),f+=m.charAt(_>>>4&15)+m.charAt(15&_);return f}function X(d){for(var _=Array(d.length>>2),m=0;m<_.length;m++)_[m]=0;for(m=0;m<8*d.length;m+=8)_[m>>5]|=(255&d.charCodeAt(m/8))<<m%32;return _}function V(d){for(var _="",m=0;m<32*d.length;m+=8)_+=String.fromCharCode(d[m>>5]>>>m%32&255);return _}function Y(d,_){d[_>>5]|=128<<_%32,d[14+(_+64>>>9<<4)]=_;for(var m=1732584193,f=-271733879,r=-1732584194,i=271733878,n=0;n<d.length;n+=16){var h=m,t=f,g=r,e=i;f=md5_ii(f=md5_ii(f=md5_ii(f=md5_ii(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_ff(f=md5_ff(f=md5_ff(f=md5_ff(f,r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+0],7,-680876936),f,r,d[n+1],12,-389564586),m,f,d[n+2],17,606105819),i,m,d[n+3],22,-1044525330),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+4],7,-176418897),f,r,d[n+5],12,1200080426),m,f,d[n+6],17,-1473231341),i,m,d[n+7],22,-45705983),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+8],7,1770035416),f,r,d[n+9],12,-1958414417),m,f,d[n+10],17,-42063),i,m,d[n+11],22,-1990404162),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+12],7,1804603682),f,r,d[n+13],12,-40341101),m,f,d[n+14],17,-1502002290),i,m,d[n+15],22,1236535329),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+1],5,-165796510),f,r,d[n+6],9,-1069501632),m,f,d[n+11],14,643717713),i,m,d[n+0],20,-373897302),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+5],5,-701558691),f,r,d[n+10],9,38016083),m,f,d[n+15],14,-660478335),i,m,d[n+4],20,-405537848),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+9],5,568446438),f,r,d[n+14],9,-1019803690),m,f,d[n+3],14,-187363961),i,m,d[n+8],20,1163531501),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+13],5,-1444681467),f,r,d[n+2],9,-51403784),m,f,d[n+7],14,1735328473),i,m,d[n+12],20,-1926607734),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+5],4,-378558),f,r,d[n+8],11,-2022574463),m,f,d[n+11],16,1839030562),i,m,d[n+14],23,-35309556),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+1],4,-1530992060),f,r,d[n+4],11,1272893353),m,f,d[n+7],16,-155497632),i,m,d[n+10],23,-1094730640),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+13],4,681279174),f,r,d[n+0],11,-358537222),m,f,d[n+3],16,-722521979),i,m,d[n+6],23,76029189),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+9],4,-640364487),f,r,d[n+12],11,-421815835),m,f,d[n+15],16,530742520),i,m,d[n+2],23,-995338651),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+0],6,-198630844),f,r,d[n+7],10,1126891415),m,f,d[n+14],15,-1416354905),i,m,d[n+5],21,-57434055),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+12],6,1700485571),f,r,d[n+3],10,-1894986606),m,f,d[n+10],15,-1051523),i,m,d[n+1],21,-2054922799),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+8],6,1873313359),f,r,d[n+15],10,-30611744),m,f,d[n+6],15,-1560198380),i,m,d[n+13],21,1309151649),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+4],6,-145523070),f,r,d[n+11],10,-1120210379),m,f,d[n+2],15,718787259),i,m,d[n+9],21,-343485551),m=safe_add(m,h),f=safe_add(f,t),r=safe_add(r,g),i=safe_add(i,e)}return Array(m,f,r,i)}function md5_cmn(d,_,m,f,r,i){return safe_add(bit_rol(safe_add(safe_add(_,d),safe_add(f,i)),r),m)}function md5_ff(d,_,m,f,r,i,n){return md5_cmn(_&m|~_&f,d,_,r,i,n)}function md5_gg(d,_,m,f,r,i,n){return md5_cmn(_&f|m&~f,d,_,r,i,n)}function md5_hh(d,_,m,f,r,i,n){return md5_cmn(_^m^f,d,_,r,i,n)}function md5_ii(d,_,m,f,r,i,n){return md5_cmn(m^(_|~f),d,_,r,i,n)}function safe_add(d,_){var m=(65535&d)+(65535&_);return(d>>16)+(_>>16)+(m>>16)<<16|65535&m}function bit_rol(d,_){return d<<_|d>>>32-_}
  var timestamp = Date.now();
  var publicApiKey = "53cab9d7e6038c561082fb52b7b3342e";
  var privateApiKey = "93575f11e2f952d22592aaa40b70fc0a3f5218a4";
  var parameters = `ts=${timestamp}&apikey=${publicApiKey}&hash=${MD5(timestamp+privateApiKey+publicApiKey)}&`;
  var baseUrl = `http://gateway.marvel.com/v1/public/${url}?${parameters}${query}`;

  return fetchCards(baseUrl);
}

 async function fetchCards(url) {
  try {
    let res = await fetch(url);
    let data = await res.json();
    return data;
  } catch (error) {
    "failed to fetch data :", error;
  }
}

async function saveAllCharactersToCache() {
  try {
    const cache = await caches.open("my-cache");
    const cachedCharactersResponse = await cache.match('characters');
    
    if (cachedCharactersResponse) {
      console.log("I dati dei personaggi sono già presenti nella cache.");
      return;
    }

    const charactersPerPage = 100;
    let allCharactersData = []; 

    let page = 1;
    let totalCharacters = 0;

    do {
      const url = 'characters';
      const query = `limit=${charactersPerPage}&offset=${(page - 1) * charactersPerPage}`;
      const pageData = await getFromMarvel(url, query);

      if (pageData.data?.results && pageData.data.results.length > 0) {
        allCharactersData = allCharactersData.concat(pageData.data.results);
        totalCharacters = pageData.data.total;
      }
      page++;
    } while (allCharactersData.length < totalCharacters);

    const charactersResponse = new Response(JSON.stringify(allCharactersData), {
      headers: {
        'content-type': 'application/json'
      }
    });
    cache.put('characters', charactersResponse);

    console.log("Dati di tutti i personaggi salvati nella cache");
  } catch (error) {
    console.error("Errore durante il salvataggio dei dati nella cache:", error);
  }
}

async function generaPersonaggi() {
  try {
    const cachedData = await caches.open("my-cache").then(cache => cache.match('characters'));
    if (!cachedData) {
      console.log("Nessun dato dei personaggi nella cache.");
      return;
    }

    const allCharactersData = await cachedData.json();

    const numCharacters = allCharactersData.length;
    const numRandomCharacters = 5;
    const randomCharacterIndices = new Set();

    while (randomCharacterIndices.size < numRandomCharacters && randomCharacterIndices.size < numCharacters) {
      const randomIndex = getRandomInt(0, numCharacters - 1);
      randomCharacterIndices.add(randomIndex);
    }

    const randomCharacters = [];
    randomCharacterIndices.forEach(index => {
      const { name, thumbnail, description, comics, series, events, stories } = allCharactersData[index];
      randomCharacters.push({ name, thumbnail, description, comics, series, events, stories });
    });

    const accountKey = getAccountKey();
    const utenti = caricaUtenti();
    const currentUser = utenti[accountKey];

    randomCharacters.forEach(character => {
      character.id = generateUniqueKey();
      currentUser.carte.push(character);
    });

    utenti[accountKey] = currentUser;

    salvaUtenti(utenti);
    displayRandomCards();
    location.reload();

  } catch (error) {
    console.error("Errore durante il salvataggio dei dati:", error);
  }
}

 function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//visualizza carte nell'account

function createCardElement(card) {
  const cardElement = document.createElement('div');
  cardElement.classList.add('card');

  const nameElement = document.createElement('h2');
  nameElement.textContent = card.name;

  const descriptionElement = document.createElement('p');
  descriptionElement.textContent = card.description || 'Descrizione non disponibile';

  
  const scambiaButton = document.createElement('button');
  scambiaButton.textContent = 'Scambia';
  scambiaButton.id = 'scambia-button';

  scambiaButton.addEventListener('click', function() {
    spostaCartaInScambi(card.id);
  });

  const imageUrl = card.thumbnail && card.thumbnail.path ? card.thumbnail.path + '.' + card.thumbnail.extension : '';
  const imageElement = document.createElement('img');
  imageElement.setAttribute('src', imageUrl);
  imageElement.setAttribute('alt', card.name);

  const comicsElement = document.createElement('div');
  const comicsTitle = document.createElement('h3');
  comicsTitle.textContent = 'Comics:';
  comicsTitle.classList.add('hidden'); 
  comicsElement.appendChild(comicsTitle);

  const comicsList = document.createElement('ul');
  if (card.comics && card.comics.items) {
    card.comics.items.forEach(comic => {
      const listItem = document.createElement('li');
      listItem.textContent = comic.name;
      comicsList.appendChild(listItem);
    });
  }
  comicsList.classList.add('hidden'); 
  comicsElement.appendChild(comicsList);

  const seriesElement = document.createElement('div');
  const seriesTitle = document.createElement('h3');
  seriesTitle.textContent = 'Series:';
  seriesTitle.classList.add('hidden'); 
  seriesElement.appendChild(seriesTitle);

  const seriesList = document.createElement('ul');
  if (card.series && card.series.items) {
    card.series.items.forEach(serie => {
      const listItem = document.createElement('li');
      listItem.textContent = serie.name;
      seriesList.appendChild(listItem);
    });
  }
  seriesList.classList.add('hidden');
  seriesElement.appendChild(seriesList);

  const eventsElement = document.createElement('div');
  const eventsTitle = document.createElement('h3');
  eventsTitle.textContent = 'Events:';
  eventsTitle.classList.add('hidden'); 
  eventsElement.appendChild(eventsTitle);

  const eventsList = document.createElement('ul');
  if (card.events && card.events.items) {
    card.events.items.forEach(event => {
      const listItem = document.createElement('li');
      listItem.textContent = event.name;
      eventsList.appendChild(listItem);
    });
  }
  eventsList.classList.add('hidden'); 
  eventsElement.appendChild(eventsList);

    const storiesElement = document.createElement('div');
    const storiesTitle = document.createElement('h3');
    storiesTitle.textContent = 'Stories:';
    storiesTitle.classList.add('hidden'); 
    storiesElement.appendChild(storiesTitle);
  
    const storiesList = document.createElement('ul');
    if (card.stories && card.stories.items) {
      card.stories.items.forEach(story => {
        const listItem = document.createElement('li');
        listItem.textContent = story.name;
        storiesList.appendChild(listItem);
      });
    }
    storiesList.classList.add('hidden'); 
    storiesElement.appendChild(storiesList);

  cardElement.addEventListener('click', () => {
    comicsTitle.classList.toggle('hidden');
    seriesTitle.classList.toggle('hidden');
    eventsTitle.classList.toggle('hidden');
    storiesTitle.classList.toggle('hidden');
    comicsList.classList.toggle('hidden');
    seriesList.classList.toggle('hidden');
    eventsList.classList.toggle('hidden');
    storiesList.classList.toggle('hidden');
  });

  cardElement.appendChild(imageElement);
  cardElement.appendChild(nameElement);
  cardElement.appendChild(descriptionElement);
  cardElement.appendChild(scambiaButton);

  cardElement.appendChild(comicsElement);
  cardElement.appendChild(seriesElement);
  cardElement.appendChild(eventsElement);
  cardElement.appendChild(storiesElement);

  return cardElement;
}

 function displayRandomCards() {
  const accountKey = getAccountKey();
  const utenti = caricaUtenti();
  const currentUser = utenti[accountKey];

  const randomCards = currentUser.carte;

  const cardContainer = document.getElementById('characters-collection');

  if (randomCards.length > 0) {
    randomCards.forEach(card => {
      const cardElement = createCardElement(card);
      cardContainer.prepend(cardElement);
    });
  }
}

function ordinaCarteAlfabeticamente() {
  const accountKey = getAccountKey();
  const utenti = caricaUtenti();
  const currentUser = utenti[accountKey];

  const carte = currentUser.carte;

  if (!carte) {
    console.log('Nessuna carta trovata.');
    return;
  }

  carte.sort((a, b) => {
    const nomeA = a.name.toLowerCase();
    const nomeB = b.name.toLowerCase();
    if (nomeA > nomeB) {
      return -1;
    }
    if (nomeA < nomeB) {
      return 1;
    }
    return 0;
  });

  currentUser.carte = carte;
  utenti[accountKey] = currentUser;
  localStorage.setItem('utenti', JSON.stringify(utenti));

  displayRandomCards();
  location.reload();
}



//crediti utente

function updateCreditiUtente() {
  const creditiUtente = getCreditiUtenteCorrente();
  const creditiElement = document.getElementById('creditiUtente');

  if (creditiElement) {
    creditiElement.textContent = `Crediti: ${creditiUtente}`;
  } else {
    console.error("Elemento non trovato per visualizzare i crediti");
  }
}

function aggiungiCrediti() {
  const creditiUtente = getCreditiUtenteCorrente();
  const nuoviCrediti = creditiUtente + 1; 

  setCreditiUtenteCorrente(nuoviCrediti);

  updateCreditiUtente();
}

function setCreditiUtenteCorrente(crediti) {
  const accountKey = getAccountKey();
  const utenti = caricaUtenti();
  
  if (utenti.hasOwnProperty(accountKey)) {
    utenti[accountKey].crediti = crediti;
    localStorage.setItem('utenti', JSON.stringify(utenti));
  } else {
    console.error("Utente non trovato nel local storage");
  }
}

function getCreditiUtenteCorrente() {

  const utentiJSON = localStorage.getItem('utenti');
  const utenti = JSON.parse(utentiJSON);

  const accountKey = getAccountKey();
  const currentUser = utenti[accountKey];

  if (currentUser) {
    return currentUser.crediti;
  } else {
    console.error("Utente non trovato");
    return 0; 
  }
}

//funzioni per lo scambio

function spostaCartaInScambi(cartaId) {
  const accountKey = getAccountKey();
  const utenti = caricaUtenti();
  const currentUser = utenti[accountKey];

  const cartaDaSpostareIndex = currentUser.carte.findIndex(carta => carta.id == cartaId);

  if (cartaDaSpostareIndex != -1) {
    const cartaDaSpostare = currentUser.carte.splice(cartaDaSpostareIndex, 1)[0];

    utenti[accountKey] = currentUser;

    salvaUtenti(utenti);

    const carteDaScambiare = caricaCarteDaScambiare();
    carteDaScambiare.push({ username: utenti[accountKey].username, carta: cartaDaSpostare });
    salvaCarteDaScambiare(carteDaScambiare);
    location.reload();

    alert("Carta spostata con successo nelle carte da scambiare");
  } else {
    alert("La carta selezionata non è stata trovata nelle carte dell'utente");
  }
}

function caricaCarteDaScambiare() {
  const carteDaScambiare = JSON.parse(localStorage.getItem('carteDaScambiare')) || [];
  return carteDaScambiare;
}

function salvaCarteDaScambiare(carteDaScambiare) {
  localStorage.setItem('carteDaScambiare', JSON.stringify(carteDaScambiare));
}



function visualizzaMercato() {
  const userCards = caricaCarteDaScambiare();
  const userCardsContainer = document.getElementById('user-cards');
  userCards.forEach(card => {
      const cardElement = createTradeCardElement(card);
      userCardsContainer.appendChild(cardElement);
  });
}

function createTradeCardElement(card) {
  const cardElement = document.createElement('div');
  cardElement.classList.add('card');

  const imageUrl = card.carta.thumbnail && card.carta.thumbnail.path ? card.carta.thumbnail.path + '.' + card.carta.thumbnail.extension : '';
  const imageElement = document.createElement('img');
  imageElement.setAttribute('src', imageUrl);
  imageElement.setAttribute('alt', card.name);

  const nameElement = document.createElement('p');
  nameElement.textContent = `Nome: ${card.carta.name}`;

  const ownerElement = document.createElement('p');
  ownerElement.textContent = `Proprietario: ${card.username}`;

  cardElement.addEventListener('click', () => {
      clickScambi(card.carta.id);
  });

  cardElement.appendChild(imageElement);
  cardElement.appendChild(nameElement);
  cardElement.appendChild(ownerElement);

  return cardElement;
}

let selectedUserCard = null;
let selectedOtherUserCard = null;

function clickScambi(cardId) {
  const utenteCorrente = caricaUtenteCorrente();
  const carteDaScambiare = caricaCarteDaScambiare();
  const cartaSelezionata = carteDaScambiare.find(carta => carta.carta.id == cardId);

  if (utenteCorrente.username == cartaSelezionata.username) {
    if (!selectedUserCard && !selectedOtherUserCard) {
      selectedUserCard = cartaSelezionata;
      alert("Hai selezionato una tua carta. Ora seleziona una carta di un altro utente");

      const index = carteDaScambiare.indexOf(cartaSelezionata);
      if (index != -1) {
        carteDaScambiare.splice(index, 1); 
        salvaCarteDaScambiare(carteDaScambiare);
      }
    } else if (!selectedUserCard) {
      alert("Hai già selezionato la carta di un altro utente. Devi prima selezionare una tua carta");
    } else {
      alert("Hai già selezionato la tua carta. Ora seleziona una carta di un altro utente");
    }
  } else {
    if (selectedUserCard && !selectedOtherUserCard) {
      selectedOtherUserCard = cartaSelezionata;
      effettuaRichiestaScambio(selectedUserCard, selectedOtherUserCard);
      selectedUserCard = null;
      selectedOtherUserCard = null;

      const index = carteDaScambiare.indexOf(cartaSelezionata);
      if (index != -1) {
        carteDaScambiare.splice(index, 1);
        salvaCarteDaScambiare(carteDaScambiare);
      }

      location.reload();
    } else {
      alert("Devi prima selezionare una tua carta e poi una carta di un altro utente");
    }
  }
}


function effettuaRichiestaScambio(cartaUtenteCorrente, cartaAltroUtente) {
  inviaRichiestaScambio(cartaUtenteCorrente, cartaAltroUtente);

  const carteDaScambiare = caricaCarteDaScambiare();
  const indexAltroUtente = carteDaScambiare.findIndex(carta => carta.id == cartaAltroUtente.id);
  if (indexAltroUtente != -1) {
    carteDaScambiare.splice(indexAltroUtente, 1);
    salvaCarteDaScambiare(carteDaScambiare);
  }
}

function inviaRichiestaScambio(cartaUtenteCorrente, cartaAltroUtente) {
  const chiaveUnivoca = generateUniqueKey(); 
  const richiestaScambio = {
    [chiaveUnivoca]: { 
      cartaUtenteCorrente: cartaUtenteCorrente,
      cartaAltroUtente: cartaAltroUtente
    }
  };

  const richiesteScambio = caricaRichiesteScambio();
  richiesteScambio.push(richiestaScambio);
  salvaRichiesteScambio(richiesteScambio);
}



function accettaRichiesta(id) {
  const richiesteScambio = caricaRichiesteScambio();
  const richiesta = richiesteScambio.find(r => Object.keys(r)[0] == id);

  if (richiesta) {
    richiesta.stato = "Accettata";

    const altroUtenteUsername = richiesta[id].cartaUtenteCorrente.username; 
    const utenti = caricaUtenti();
    const key = getAccountKey();
    const currentUser = utenti[key];

    const altroUtente = Object.values(utenti).find(utente => utente.username == altroUtenteUsername);

    const cartaUtenteCorrente = richiesta[id].cartaUtenteCorrente.carta;
    const cartaAltroUtente = richiesta[id].cartaAltroUtente.carta;
    currentUser.carte.push(cartaUtenteCorrente);
    altroUtente.carte.push(cartaAltroUtente);

    const index = richiesteScambio.indexOf(richiesta);
    if (index !== -1) {
      richiesteScambio.splice(index, 1);
      salvaRichiesteScambio(richiesteScambio);
    }

    localStorage.setItem('utenti', JSON.stringify(utenti));

    location.reload();
  }
}

function rifiutaRichiesta(id) {
  const richiesteScambio = caricaRichiesteScambio();

  const richiesta = richiesteScambio.find(r => Object.keys(r)[0] === id);

  if (richiesta) {
    const index = richiesteScambio.indexOf(richiesta);
    if (index != -1) {
      richiesteScambio.splice(index, 1);

      salvaRichiesteScambio(richiesteScambio);

      const carteDaScambiare = caricaCarteDaScambiare();
      const carteScambiate = richiesta[id];
      carteDaScambiare.push(carteScambiate.cartaAltroUtente);
      carteDaScambiare.push(carteScambiate.cartaUtenteCorrente);

      salvaCarteDaScambiare(carteDaScambiare);

      location.reload();
    }
  }
}


function salvaRichiesteScambio(richiesteScambio) {
  localStorage.setItem("richiesteScambio", JSON.stringify(richiesteScambio));
}

function caricaRichiesteScambio() {
  const carteInScambioJson = localStorage.getItem('richiesteScambio');
  return JSON.parse(carteInScambioJson) || [];
}


function visualizzaCarteInScambio() {
  const container = document.getElementById('carte-in-scambio');
  const carteInScambio = caricaRichiesteScambio();

  carteInScambio.forEach(scambio => {

    const uniqueKey = Object.keys(scambio)[0];
    const carteScambiate = scambio[uniqueKey];

    const cartaUtenteCorrente = carteScambiate.cartaUtenteCorrente;
    const cartaAltroUtente = carteScambiate.cartaAltroUtente;

    const coppiaScambioElement = document.createElement('div');
    coppiaScambioElement.classList.add('coppia-scambio'); 

    const cartaUtenteCorrenteElement = createTradeCardElement(cartaUtenteCorrente);
    const cartaAltroUtenteElement = createTradeCardElement(cartaAltroUtente);


    coppiaScambioElement.appendChild(cartaUtenteCorrenteElement);
    coppiaScambioElement.appendChild(cartaAltroUtenteElement);

    container.appendChild(coppiaScambioElement);
  
    if (cartaAltroUtente.username == caricaUtenteCorrente().username) {
      const accettaButton = document.createElement('button');
      const rifiutaButton = document.createElement('button');
      accettaButton.textContent = 'Accetta';
      rifiutaButton.textContent = 'Rifiuta';
      accettaButton.classList.add('accept-button');
      rifiutaButton.classList.add('reject-button');
      accettaButton.addEventListener('click', function() {
        accettaRichiesta(uniqueKey);
      });
      rifiutaButton.addEventListener('click', function() {
        rifiutaRichiesta(uniqueKey);
      });
      coppiaScambioElement.appendChild(accettaButton);
      coppiaScambioElement.appendChild(rifiutaButton);
      container.appendChild(accettaButton);
      container.appendChild(rifiutaButton);
    }
    
  });
}

//al caricamento delle pagine
window.onload = function() {
  var queryString = window.location.search;
  var urlParams = new URLSearchParams(queryString);
  var username = urlParams.get('username');

  if (username) {
    document.getElementById("nomeUtente").textContent = username;
  }
  const currentPage = window.location.pathname;
  if (currentPage.includes("account.html")) {
    saveAllCharactersToCache();
    displayRandomCards();
    updateCreditiUtente();
    getInfoUtente();
  } 
  else if (currentPage.includes("scambi.html")) {
    visualizzaMercato();
    visualizzaCarteInScambio();
  }
};

//bottoni
if (document.getElementById("bottoneVisualizza")) {
  const addCardBtn = document.getElementById("bottoneVisualizza");

  addCardBtn.addEventListener("click", function() {
  const creditiUtente = getCreditiUtenteCorrente();
    if (creditiUtente > 0) {
      generaPersonaggi();
      setCreditiUtenteCorrente(creditiUtente - 1);
      updateCreditiUtente();
    }
  });
}

if (document.getElementById("aggiungiCreditiButton")) {
  const aggiungiCreditiButton = document.getElementById('aggiungiCreditiButton');
  if (aggiungiCreditiButton) {
    aggiungiCreditiButton.addEventListener('click', aggiungiCrediti);
  } else {
    console.error("Bottone 'Aggiungi Crediti' non trovato.");
  }
}

const utenteCorrente = caricaUtenteCorrente();

const scambiButton = document.getElementById('scambi-button');

if (document.getElementById("scambi-button")) {
  scambiButton.addEventListener('click', () => {
  const link = 'scambi.html?username=' + encodeURIComponent(utenteCorrente.username);

  window.location.href = link;
});
}

const eliminaUtenteButton = document.getElementById('deleteUserButton');
eliminaUtenteButton.addEventListener('click', function() {
    eliminaAccount();
});

const ordinaCarteButton = document.getElementById('ordinaCarteButton');
ordinaCarteButton.addEventListener('click', function() {
    ordinaCarteAlfabeticamente();
});
