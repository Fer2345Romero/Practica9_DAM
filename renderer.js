document.addEventListener("DOMContentLoaded", () => {
    const productForm = document.getElementById('productForm');
    const productIdInput = document.getElementById('productId');
    const productNameInput = document.getElementById('productName');
    const productQuantityInput = document.getElementById('productQuantity');
    const productList = document.getElementById('productList');
    const cancelButton = document.getElementById('cancelButton');

   let products = JSON.parse(localStorage.getItem('products')) || []; 
const body = document.body;
const themeToggle = document.getElementById("theme-toggle");

// Verificar si hay un tema guardado
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    themeToggle.textContent = " ☀️ Modo Claro";
}

// Alternar el tema
themeToggle.addEventListener('click', () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? " ☀️ Modo Claro" : " 🌙 Modo Oscuro";
});

function renderProducts() {
    productList.innerHTML = '';
    products.forEach(product => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${product.name} - Cantidad: ${product.quantity}</span>
            <div>
                <button class="edit" data-id="${product.id}">Editar</button>
                <button class="delete" data-id="${product.id}">Eliminar</button>
            </div>
        `;
        productList.appendChild(li);
    });
}

// Crear / Editar
productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = productIdInput.value;
    const name = productNameInput.value;
    const quantity = parseInt(productQuantityInput.value);

    if (id) {
        // Actualizar producto existente
        products = products.map(p => p.id == id ? { ...p, name, quantity } : p);
    } else {
        // Crear producto
        const newProduct = {
            id: Date.now(),
            name,
            quantity
        };
        products.push(newProduct);
    }

    localStorage.setItem('products', JSON.stringify(products));
    resetForm();
    renderProducts();
});

// Edit / Eliminar
productList.addEventListener('click', (e) => {
    // Con este editar, nos referimos a cargar los elementos en el formulario
    if (e.target.classList.contains('edit')) {
        const id = e.target.getAttribute('data-id');
        const productToEdit = products.find(p => p.id == id);

        productIdInput.value = productToEdit.id;
        productNameInput.value = productToEdit.name;
        productQuantityInput.value = productToEdit.quantity;
        cancelButton.style.display = 'inline-block';
    }

    if (e.target.classList.contains('delete')) {
        const id = e.target.getAttribute('data-id');
        products = products.filter(p => p.id != id);

        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
    }
});

cancelButton.addEventListener('click', () => {
    resetForm();
});

function resetForm() {
    productForm.reset();
    productIdInput.value = "";
    cancelButton.style.display = 'none';
}
renderProducts();
});