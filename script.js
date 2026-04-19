const products = [  
    { id: 1, brand: 'Apple', name: 'iPhone 15 Pro Max', price: 5499000, img: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400' },  
    { id: 2, brand: 'Samsung', name: 'Galaxy S24 Ultra', price: 5699000, img: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400' },  
    { id: 3, brand: 'Xiaomi', name: 'Poco X6 Pro', price: 1699000, img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400' },  
    { id: 4, brand: 'Google', name: 'Pixel 8 Pro', price: 4299000, img: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=400' },  
    { id: 5, brand: 'Apple', name: 'iPhone 13', price: 3199000, img: 'https://images.unsplash.com/photo-1633113088417-57352355523b?w=400' },  
    { id: 6, brand: 'Motorola', name: 'Moto Edge 40', price: 1450000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400' }  
];  
  
let cart = JSON.parse(localStorage.getItem('nexus_cart')) || [];  
  
function loadProducts() {  
    const grid = document.getElementById('productGrid');  
    if(!grid) return;  
      
    grid.innerHTML = products.map(p => `  
        <div class="product-card">  
            <img src="${p.img}" alt="${p.name}">  
            <p style="color: #888; font-size: 11px; margin-top: 10px; text-transform: uppercase;">${p.brand}</p>  
            <h3 style="font-size: 16px; margin: 5px 0 10px 0; min-height: 40px;">${p.name}</h3>  
            <p style="font-weight: bold; font-size: 1.2rem; margin-bottom: 15px;">$${p.price.toLocaleString()}</p>  
            <button class="add-btn" onclick="addToCart(${p.id})">Añadir al carrito</button>  
        </div>  
    `).join('');  
    updateUI();  
}  
  
function addToCart(id) {  
    const product = products.find(p => p.id === id);  
    const inCart = cart.find(item => item.id === id);  
  
    if (inCart) {  
        inCart.qty++;  
    } else {  
        cart.push({ ...product, qty: 1 });  
    }  
      
    save();  
    showToast();  
}  
  
function save() {  
    localStorage.setItem('nexus_cart', JSON.stringify(cart));  
    updateUI();  
}  
  
function updateUI() {  
    const badge = document.getElementById('cartBadge');  
    const itemsContainer = document.getElementById('cartItems');  
    const totalSpan = document.getElementById('cartTotal');  
      
    const count = cart.reduce((acc, item) => acc + item.qty, 0);  
    badge.innerText = count;  
    badge.classList.toggle('visible', count > 0);  
  
    let total = 0;  
    if (cart.length === 0) {  
        itemsContainer.innerHTML = `<p style="text-align:center; color:#888; margin-top:50px;">El carrito está vacío</p>`;  
    } else {  
        itemsContainer.innerHTML = cart.map(item => {  
            total += item.price * item.qty;  
            return `  
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 10px;">  
                    <div>  
                        <div style="font-weight: bold; font-size: 14px;">${item.name}</div>  
                        <div style="font-size: 12px; color: #666;">Cant: ${item.qty} × $${item.price.toLocaleString()}</div>  
                    </div>  
                    <div style="font-weight: bold;">$${(item.price * item.qty).toLocaleString()}</div>  
                </div>  
            `;  
        }).join('');  
    }  
  
    totalSpan.innerText = `$${total.toLocaleString()}`;  
}  
  
function toggleCart() {  
    document.getElementById('cartPanel').classList.toggle('open');  
    document.getElementById('overlay').classList.toggle('open');  
}  
  
function sendWhatsAppOrder() {  
    if (cart.length === 0) return alert("Tu carrito está vacío");  
      
    const phone = "17862623917";  
    let message = "¡Hola NEXUS! 👋 Quisiera realizar un pedido:\n\n";  
    let total = 0;  
  
    cart.forEach(item => {  
        message += `• ${item.name} (x${item.qty}) - $${(item.price * item.qty).toLocaleString()}\n`;  
        total += item.price * item.qty;  
    });  
  
    message += `\n*TOTAL: $${total.toLocaleString()}*`;  
      
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');  
}  
  
function showToast() {  
    const toast = document.getElementById('toast');  
    toast.style.display = 'block';  
    setTimeout(() => { toast.style.display = 'none'; }, 2000);  
}  
  
// Iniciar cuando el documento esté listo  
document.addEventListener('DOMContentLoaded', loadProducts);  
