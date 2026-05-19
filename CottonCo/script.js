// ===============================
// LISTA DE PRODUTOS
// ===============================

const products = [

    {
        name: 'Camiseta Básica Preta',
        category: 'Camisetas',
        price: 'R$ 79,90',
        oldPrice: 'R$ 99,90',
        discount: '20% OFF',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800'
    },

    {
        name: 'Camisa Linho Bege',
        category: 'Camisas',
        price: 'R$ 149,90',
        oldPrice: 'R$ 179,90',
        discount: '15% OFF',
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800'
    },

    {
        name: 'Calça Alfaiataria Preta',
        category: 'Calças',
        price: 'R$ 199,90',
        oldPrice: 'R$ 220,00',
        discount: '10% OFF',
        image: 'https://images.unsplash.com/photo-1506629905607-cb3b70a5ca0d?q=80&w=800'
    },

    {
        name: 'Jaqueta Sarja Preta',
        category: 'Jaquetas',
        price: 'R$ 229,90',
        oldPrice: 'R$ 289,90',
        discount: '20% OFF',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800'
    },

    {
        name: 'Polo Azul Marinho',
        category: 'Polos',
        price: 'R$ 89,90',
        oldPrice: 'R$ 109,90',
        discount: '15% OFF',
        image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=800'
    },

    {
        name: 'Bermuda Sarja Bege',
        category: 'Bermudas',
        price: 'R$ 99,90',
        oldPrice: 'R$ 110,90',
        discount: '10% OFF',
        image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800'
    },

    {
        name: 'Camiseta Básica Verde',
        category: 'Camisetas',
        price: 'R$ 79,90',
        oldPrice: 'R$ 89,90',
        discount: '15% OFF',
        image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=800'
    },

    {
        name: 'Camisa Social Azul',
        category: 'Camisas',
        price: 'R$ 149,90',
        oldPrice: 'R$ 169,90',
        discount: '10% OFF',
        image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=800'
    },

    {
        name: 'Calça Chino Bege',
        category: 'Calças',
        price: 'R$ 179,90',
        oldPrice: 'R$ 220,00',
        discount: '20% OFF',
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800'
    },

    {
        name: 'Jaqueta Bomber Areia',
        category: 'Jaquetas',
        price: 'R$ 199,90',
        oldPrice: 'R$ 239,90',
        discount: '15% OFF',
        image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=800'
    },

    {
        name: 'Camisa Linho Branca',
        category: 'Camisas',
        price: 'R$ 139,90',
        oldPrice: 'R$ 169,90',
        discount: '10% OFF',
        image: 'https://images.unsplash.com/photo-1604695573706-53170668f6a6?q=80&w=800'
    },

    {
        name: 'Conjunto Moletom Azul',
        category: 'Conjuntos',
        price: 'R$ 159,90',
        oldPrice: 'R$ 179,90',
        discount: '10% OFF',
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800'
    }

];


// ===============================
// ELEMENTOS HTML
// ===============================

const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');

let cart = 0;


// ===============================
// FUNÇÃO QUE CRIA OS PRODUTOS
// ===============================

function renderProducts() {

    productsGrid.innerHTML = '';

    products.forEach((product) => {

        const card = document.createElement('div');

        card.classList.add('product-card');

        card.innerHTML = `
        
            <span class="discount">${product.discount}</span>

            <button class="favorite-btn">
                <i class="fa-regular fa-heart"></i>
            </button>

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="category">${product.category}</p>

                <div>
                    <span class="price">${product.price}</span>
                    <span class="old-price">${product.oldPrice}</span>
                </div>

                <button class="buy-btn">
                    Adicionar ao carrinho
                </button>

            </div>

        `;

        // ===============================
        // BOTÃO DE COMPRA
        // ===============================

        const buyButton = card.querySelector('.buy-btn');

        buyButton.addEventListener('click', () => {

            cart++;

            cartCount.textContent = cart;

            buyButton.textContent = 'Adicionado!';

            buyButton.style.backgroundColor = '#ff8f6b';

        });


        // ===============================
        // BOTÃO FAVORITO
        // ===============================

        const favoriteButton = card.querySelector('.favorite-btn');

        favoriteButton.addEventListener('click', () => {

            favoriteButton.classList.toggle('active');

            if (favoriteButton.classList.contains('active')) {

                favoriteButton.innerHTML =
                    '<i class="fa-solid fa-heart"></i>';

                favoriteButton.style.color = 'red';

            } else {

                favoriteButton.innerHTML =
                    '<i class="fa-regular fa-heart"></i>';

                favoriteButton.style.color = 'black';

            }

        });


        // ADICIONA O CARD NA TELA

        productsGrid.appendChild(card);

    });

}


// ===============================
// BOTÃO LIMPAR FILTROS
// ===============================

const clearFiltersButton =
    document.getElementById('clearFilters');

clearFiltersButton.addEventListener('click', () => {

    const checkboxes =
        document.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach((checkbox) => {

        checkbox.checked = false;

    });

    alert('Filtros limpos com sucesso!');

});


// ===============================
// INICIALIZAÇÃO
// ===============================

renderProducts();