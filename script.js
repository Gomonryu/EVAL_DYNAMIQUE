async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();

    const products = data.slice(0, 12);

    const container = document.getElementById('product-container');
    container.innerHTML = '';

    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" />
        <div class="title">${product.title}</div>
        <div class="price">${product.price} €</div>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error);
    document.getElementById('product-container').innerHTML =
      '<p class="loading">Erreur de chargement des produits</p>';
  }
}

document.addEventListener('DOMContentLoaded', fetchProducts);