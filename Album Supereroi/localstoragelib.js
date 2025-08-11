function registraUtente() {
    var email = document.getElementById('inputEmail').value;
    var password = document.getElementById('inputPassword').value;
    var username = document.getElementById('inputNomeUtente').value;
    var supereroe = document.getElementById('inputFavHero').value;
  
    if (!username || !password || !email || !supereroe) {
      console.log("Errore: tutti i campi devono essere compilati");
      return;
    }
  
    var utenti = caricaUtenti();
  
    var utente = {
      'username': username,
      'password': password,
      'carte': [],
      'crediti': 1,
      'email': email,
      'SupFav': supereroe
    };
    
    var utenteCorrente = {
        'username': username,
        'password':password
      };

    if (!controllaEsistenza(utente, utenti)) {
        
            var uniqueKey = generateUniqueKey();
  
            utenti[uniqueKey] = utente;

            localStorage.setItem('utenti', JSON.stringify(utenti));
            localStorage.setItem('utenteCorrente', JSON.stringify(utenteCorrente));
            location.href = 'account.html?username=' + encodeURIComponent(utente.username);
            
        } 
      else alert('Utente già esistente');
}
  
function caricaUtenti() {
    var utenti = {};
  
    if (localStorage.getItem('utenti')) {
      utenti = JSON.parse(localStorage.getItem('utenti')) || {};
    }
    return utenti;
}  

function generateUniqueKey() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function login() {
    var username = document.getElementById('inputNomeLogin').value;
    var password = document.getElementById('inputPasswordLogin').value;
    
    var utenteCorrente = {
    'username': username,
    'password':password,
  };

  if (username.length == 0 || password.length == 0) {
    alert('Uno o più campi non compilati');
    return;
}
    utenti=caricaUtenti();
  
    if (controllaEsistenza(utenteCorrente, utenti)) {
        
        if (controllaPassword(utenteCorrente, utenti)) {

            localStorage.setItem('utenteCorrente', JSON.stringify(utenteCorrente));
            location.href = 'account.html?username=' + encodeURIComponent(utenteCorrente.username);
            
        } 
        else alert('Password errata');
    } 

    else alert('Utente non esistente');
}

function controllaPassword(newUtente, utenti) {
    var risultato = Object.values(utenti).find(utente => {
        return utente.password == newUtente.password;
    });

    if (risultato != undefined)
        return true
     else return false
}

function controllaEsistenza(newUtente, utenti) {
    var risultato = Object.values(utenti).find(utente => {
        return utente.username == newUtente.username;
    });

    if (risultato != undefined) 
        return true
     else return false
}

function getAccountKey() {
    var utenti = caricaUtenti();
    var accountKey = null;
    var username= document.getElementById("nomeUtente").textContent;

    Object.keys(utenti).forEach(function(key) {
      if (utenti[key].username == username) {
        accountKey = key;
        return; 
      }
    });
    
    return accountKey;
  }  

  function caricaUtenteCorrente() {
    var utente = {};
  
    if (localStorage.getItem('utenteCorrente')) {
      utente = JSON.parse(localStorage.getItem('utenteCorrente')) || {};
    }
    return utente;
} 
 

 function salvaUtenti(utenti) {
  try {

    const utentiJSON = JSON.stringify(utenti);

    localStorage.setItem("utenti", utentiJSON);

  } catch (error) {
    console.error("Errore durante il salvataggio dei dati utenti nel local storage:", error);
  }
}

function modificaUtente() {
    var email = document.getElementById('inputModificaEmail').value;
    var password = document.getElementById('inputModificaPassword').value;
    var nomeUtente = document.getElementById('inputModificaNomeUtente').value;
    var supereroe = document.getElementById('inputModificaSupFav').value;


    var utente = caricaUtenteCorrente() ;
    
  
    var utenti = caricaUtenti();
  var accountKey = getAccountKey();
  var utenteCorrente = utenti[accountKey];

  if (email) {
    utenteCorrente.email = email;
  }
  if (password) {
    utenteCorrente.password = password;
    utente.password=password;
  }

  if (supereroe) {
    utenteCorrente.SupFav = supereroe;
  }

  if (nomeUtente) {

    if (controllaEsistenza({ username: nomeUtente }, utenti)) {
      alert("Errore: il nome utente è già in uso");
      return;
    }
    
   // Modifica il nome utente nelle carte da scambiare
   const carteDaScambiare = caricaCarteDaScambiare();
   carteDaScambiare.forEach(function (richiestaScambio) {

       if (richiestaScambio.username == utente.username) {
           richiestaScambio.username = nomeUtente;
       }

   });

   
   salvaCarteDaScambiare(carteDaScambiare);
   utenteCorrente.username = nomeUtente;
   utente.username = nomeUtente;
  }

  localStorage.setItem('utenteCorrente', JSON.stringify(utente));
  localStorage.setItem('utenti', JSON.stringify(utenti));
  location.href = 'account.html?username=' + encodeURIComponent(utenteCorrente.username);
}

//funzioni per caricare e salvare le carte nel mercato scambi

function caricaCarteDaScambiare() {
  const carteDaScambiare = JSON.parse(localStorage.getItem('carteDaScambiare')) || [];
  return carteDaScambiare;
}

function salvaCarteDaScambiare(carteDaScambiare) {
  localStorage.setItem('carteDaScambiare', JSON.stringify(carteDaScambiare));
}

//elimina l'account corrente con le relative carte

function eliminaAccount() {
  const utenteCorrente = caricaUtenteCorrente();
  if (!utenteCorrente) {
      alert('Nessun account corrente trovato');
      return;
  }

  const carteDaScambiare = caricaCarteDaScambiare();

  const carteDaMantenere = carteDaScambiare.filter((carta) => {
      return carta.username !== utenteCorrente.username;
  });

  salvaCarteDaScambiare(carteDaMantenere);

  const utenti = caricaUtenti();
  const key= getAccountKey();
  delete utenti[key];
  localStorage.setItem('utenti', JSON.stringify(utenti));

  location.href = 'registrazione.html';
}


function getInfoUtente(){
  const utente = caricaUtenti();
  const key = getAccountKey();
  const utenteCorrente = utente[key];

  document.getElementById('nomeUtenteLoggato').textContent = utenteCorrente.username;
  document.getElementById('emailUtenteLoggato').textContent = utenteCorrente.email;
  document.getElementById('supereroePreferitoUtenteLoggato').textContent = utenteCorrente.SupFav;
}
  