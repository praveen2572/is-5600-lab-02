/* add your code here */

const userContent = `
[
  {
    "id": 1,
    "user": {
      "firstname": "Sarah",
      "lastname": "Jones",
      "address": "12 Green Street",
      "city": "Austin",
      "email": "sarah@example.com"
    },
    "portfolio": [
      { "symbol": "AAPL", "owned": 12 },
      { "symbol": "MSFT", "owned": 8 }
    ]
  },
  {
    "id": 2,
    "user": {
      "firstname": "Michael",
      "lastname": "Lee",
      "address": "48 Oak Avenue",
      "city": "Denver",
      "email": "michael@example.com"
    },
    "portfolio": [
      { "symbol": "TSLA", "owned": 5 },
      { "symbol": "NVDA", "owned": 3 }
    ]
  }
]
`;

const stockContent = `
[
  { "symbol": "AAPL", "name": "Apple Inc.", "sector": "Technology", "subIndustry": "Consumer Electronics", "address": "1 Apple Park Way, Cupertino, CA" },
  { "symbol": "MSFT", "name": "Microsoft Corp.", "sector": "Technology", "subIndustry": "Software", "address": "1 Microsoft Way, Redmond, WA" },
  { "symbol": "TSLA", "name": "Tesla, Inc.", "sector": "Automotive", "subIndustry": "Electric Vehicles", "address": "3500 Deer Creek Rd, Palo Alto, CA" },
  { "symbol": "NVDA", "name": "NVIDIA Corp.", "sector": "Technology", "subIndustry": "Semiconductors", "address": "2788 San Tomas Expressway, Santa Clara, CA" }
]
`;


document.addEventListener('DOMContentLoaded', () => {
  const usersData = JSON.parse(userContent);
  const stocksInfo = JSON.parse(stockContent);
  const saveBtn = document.querySelector('#btnSave');
  const removeBtn = document.querySelector('#btnDelete');
  createUserList(usersData, stocksInfo);

  saveBtn.addEventListener('click', e => {
    e.preventDefault();
    const uid = document.querySelector('#userID').value;
    const f = document.querySelector('#firstname').value;
    const l = document.querySelector('#lastname').value;
    const addr = document.querySelector('#address').value;
    const cty = document.querySelector('#city').value;
    const mail = document.querySelector('#email').value;

    const index = usersData.findIndex(u => u.id == uid);
    if (index !== -1) {
      usersData[index].user.firstname = f;
      usersData[index].user.lastname = l;
      usersData[index].user.address = addr;
      usersData[index].user.city = cty;
      usersData[index].user.email = mail;
      createUserList(usersData, stocksInfo);
    }
  });

  removeBtn.addEventListener('click', e => {
    e.preventDefault();
    const idVal = document.querySelector('#userID').value;
    const idx = usersData.findIndex(u => u.id == idVal);
    if (idx !== -1) {
      usersData.splice(idx, 1);
      createUserList(usersData, stocksInfo);
      clearUserForm();
      clearPortfolio();
      clearStockData();
    }
  });
});

function createUserList(allUsers, allStocks) {
  const list = document.querySelector('.user-list');
  list.innerHTML = '';
  allUsers.forEach(({ user, id }) => {
    const item = document.createElement('li');
    item.textContent = `${user.lastname}, ${user.firstname}`;
    item.dataset.uid = id;
    list.appendChild(item);
  });
  list.onclick = e => {
    if (e.target.tagName === 'LI') {
      const chosen = allUsers.find(u => u.id == e.target.dataset.uid);
      showUser(chosen);
      showPortfolio(chosen, allStocks);
    }
  };
}

function showUser(entry) {
  const { user, id } = entry;
  document.querySelector('#userID').value = id;
  document.querySelector('#firstname').value = user.firstname;
  document.querySelector('#lastname').value = user.lastname;
  document.querySelector('#address').value = user.address;
  document.querySelector('#city').value = user.city;
  document.querySelector('#email').value = user.email;
}

function showPortfolio(owner, stocks) {
  const list = document.querySelector('.portfolio-list');
  list.innerHTML = '';
  owner.portfolio.forEach(p => {
    const sym = document.createElement('p');
    const num = document.createElement('p');
    const btn = document.createElement('button');
    sym.textContent = p.symbol;
    num.textContent = p.owned;
    btn.textContent = 'View';
    btn.dataset.symbol = p.symbol;
    list.appendChild(sym);
    list.appendChild(num);
    list.appendChild(btn);
  });
  list.onclick = e => {
    if (e.target.tagName === 'BUTTON') {
      displayStock(e.target.dataset.symbol, stocks);
    }
  };
}

function displayStock(symbol, stockData) {
  const chosen = stockData.find(s => s.symbol == symbol);
  if (chosen) {
    document.querySelector('#stockName').textContent = chosen.name;
    document.querySelector('#stockSector').textContent = chosen.sector;
    document.querySelector('#stockIndustry').textContent = chosen.subIndustry;
    document.querySelector('#stockAddress').textContent = chosen.address;
    document.querySelector('#logo').src = `logos/${symbol}.svg`;
  }
}

function clearUserForm() {
  document.querySelector('#userID').value = '';
  document.querySelector('#firstname').value = '';
  document.querySelector('#lastname').value = '';
  document.querySelector('#address').value = '';
  document.querySelector('#city').value = '';
  document.querySelector('#email').value = '';
}

function clearPortfolio() {
  document.querySelector('.portfolio-list').innerHTML = '';
}

function clearStockData() {
  document.querySelector('#stockName').textContent = '';
  document.querySelector('#stockSector').textContent = '';
  document.querySelector('#stockIndustry').textContent = '';
  document.querySelector('#stockAddress').textContent = '';
  document.querySelector('#logo').src = '';
}


