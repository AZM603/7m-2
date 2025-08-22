let div = document.querySelector('div');

fetch('https://fakestoreapi.com/products?limit=10')
  .then((res) => res.json())
  .then((data) => {
    console.log(data);

    data.map((item) => {
      div.innerHTML += `
        <div class= 'card'>

<img src="${item.image}" alt="">

          <h1>${item.title}</h1>
          <b>${item.description}</b>
          <b>${item.price}</b>
          <button>${'Sotib olish'}</button>
        </div>  

    
      `;
    });
  });