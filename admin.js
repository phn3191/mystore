// API URL
const API_URL = 'https://my-json-server.typicode.com/phn3191/mockupapi-mystore/products';

// DOM Elements
const productList = document.getElementById('product-list');
const userList = document.getElementById('user-list');
const openAddProductModal = document.getElementById('open-add-product-modal');
const productModal = document.getElementById('product-modal');
const closeProductModal = document.getElementById('close-product-modal');
const productForm = document.getElementById('product-form');
const modalTitle = document.getElementById('modal-title');

// Form inputs
const productIdInput = document.getElementById('product-id');
const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const productImageInput = document.getElementById('product-image');
const productCategoryInput = document.getElementById('product-category');
const productHotInput = document.getElementById('product-hot');
const productDescriptionInput = document.getElementById('product-description');

// Class Product
class Product {
    constructor(id, name, price, image, category, hot, description) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.image = image;
        this.category = category;
        this.hot = hot;
        this.description = description;
    }

    render(index) {
        const hotBadge = this.hot
            ? '<span class="badge badge-success">✓ Nổi bật</span>'
            : '<span class="badge badge-secondary">Không</span>';

        return `
        <tr>
            <td>${index + 1}</td>
            <td><img src="${this.image}" alt="${this.name}" onerror="this.src='https://via.placeholder.com/60'"></td>
            <td>${this.name}</td>
            <td>${parseInt(this.price).toLocaleString('vi-VN')} đ</td>
            <td>${this.category}</td>
            <td>${hotBadge}</td>
            <td>
                <button class="action-button edit-button" data-id="${this.id}" title="Sửa">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-button delete-button" data-id="${this.id}" title="Xóa">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
        `;
    }
}

// Load và hiển thị danh sách sản phẩm
function loadProducts() {
    fetch(API_URL)
        .then(response => response.json())
        .then(products => {
            let html = "";
            products.forEach((item, index) => {
                const product = new Product(
                    item.id,
                    item.name,
                    item.price,
                    item.image,
                    item.category,
                    item.hot,
                    item.description
                );
                html += product.render(index);
            });
            productList.innerHTML = html || '<tr><td colspan="7" style="text-align:center; padding:20px;">Chưa có sản phẩm nào</td></tr>';

            // Gán sự kiện cho các nút edit và delete
            attachEventListeners();
        })
        .catch(error => {
            console.error("Lỗi khi tải sản phẩm:", error);
            productList.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:red;">Không thể tải dữ liệu</td></tr>';
        });
}

// Gán sự kiện cho các nút edit và delete
function attachEventListeners() {
    // Sự kiện Edit
    const editButtons = document.querySelectorAll('.edit-button');
    editButtons.forEach(button => {
        button.addEventListener('click', handleEdit);
    });

    // Sự kiện Delete
    const deleteButtons = document.querySelectorAll('.delete-button');
    deleteButtons.forEach(button => {
        button.addEventListener('click', handleDelete);
    });
}

// Mở Modal thêm sản phẩm
if (openAddProductModal) {
    openAddProductModal.addEventListener('click', () => {
        modalTitle.textContent = 'Thêm sản phẩm';
        productForm.reset();
        productIdInput.value = '';
        productModal.style.display = 'block';
    });
}

// Đóng Modal
if (closeProductModal) {
    closeProductModal.addEventListener('click', () => {
        productModal.style.display = 'none';
    });
}

// Đóng modal khi click bên ngoài
window.addEventListener('click', (e) => {
    if (e.target === productModal) {
        productModal.style.display = 'none';
    }
});

// Xử lý Submit Form (Thêm/Sửa)
if (productForm) {
    productForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const productId = productIdInput.value;
        const fileInput = document.getElementById('product-image');
        const file = fileInput.files[0];

        // Tạo object dữ liệu sản phẩm
        const productData = {
            name: productNameInput.value,
            price: parseInt(productPriceInput.value),
            category: productCategoryInput.value,
            hot: productHotInput.value === 'true',
            description: productDescriptionInput.value
        };

        if (file) {
            // Nếu có file mới, đọc và chuyển thành Base64
            const reader = new FileReader();
            reader.onload = function (e) {
                const imageBase64 = e.target.result;
                productData.image = imageBase64;

                if (productId) {
                    // Cập nhật sản phẩm
                    updateProduct(productId, productData);
                } else {
                    // Thêm sản phẩm mới
                    addProduct(productData);
                }
            };
            reader.readAsDataURL(file);
        } else {
            if (productId) {
                // Cập nhật sản phẩm (giữ nguyên ảnh cũ)
                fetch(`${API_URL}/${productId}`)
                    .then(response => response.json())
                    .then(oldProduct => {
                        productData.image = oldProduct.image;
                        updateProduct(productId, productData);
                    })
                    .catch(error => {
                        console.error("Lỗi:", error);
                        alert('✗ Có lỗi xảy ra!');
                    });
            } else {
                alert("Vui lòng chọn hình ảnh sản phẩm!");
            }
        }
    });
}

// Hàm thêm sản phẩm mới
function addProduct(productData) {
    const newProduct = {
        id: Date.now().toString(),
        ...productData
    };

    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newProduct)
    })
        .then(response => response.json())
        .then(() => {
            alert('✓ Thêm sản phẩm thành công!');
            productModal.style.display = 'none';
            productForm.reset();
            loadProducts();
        })
        .catch(error => {
            console.error("Lỗi khi thêm:", error);
            alert('✗ Có lỗi xảy ra khi thêm sản phẩm!');
        });
}

// Hàm cập nhật sản phẩm
function updateProduct(productId, productData) {
    fetch(`${API_URL}/${productId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: productId, ...productData })
    })
        .then(response => response.json())
        .then(() => {
            alert('✓ Cập nhật sản phẩm thành công!');
            productModal.style.display = 'none';
            loadProducts();
        })
        .catch(error => {
            console.error("Lỗi khi cập nhật:", error);
            alert('✗ Có lỗi xảy ra khi cập nhật!');
        });
}

// Xử lý Edit
function handleEdit(e) {
    const productId = e.currentTarget.getAttribute('data-id');

    fetch(`${API_URL}/${productId}`)
        .then(response => response.json())
        .then(product => {
            modalTitle.textContent = 'Sửa sản phẩm';
            productIdInput.value = product.id;
            productNameInput.value = product.name;
            productPriceInput.value = product.price;
            productImageInput.value = "";
            productCategoryInput.value = product.category;
            productHotInput.value = product.hot.toString();
            productDescriptionInput.value = product.description;
            productModal.style.display = 'block';
        })
        .catch(error => {
            console.error("Lỗi khi lấy thông tin sản phẩm:", error);
            alert('✗ Không thể tải thông tin sản phẩm!');
        });
}

// Xử lý Delete
function handleDelete(e) {
    const productId = e.currentTarget.getAttribute('data-id');

    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
        fetch(`${API_URL}/${productId}`, {
            method: 'DELETE'
        })
            .then(() => {
                alert('✓ Xóa sản phẩm thành công!');
                loadProducts();
            })
            .catch(error => {
                console.error("Lỗi khi xóa:", error);
                alert('✗ Có lỗi xảy ra khi xóa sản phẩm!');
            });
    }
}

// Xử lý chuyển đổi tab
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Xóa active class khỏi tất cả links
        navLinks.forEach(l => l.classList.remove('active'));

        // Thêm active class cho link được click
        e.currentTarget.classList.add('active');

        // Ẩn tất cả sections
        contentSections.forEach(section => {
            section.style.display = 'none';
        });

        // Hiển thị section tương ứng
        const sectionId = e.currentTarget.getAttribute('data-section');
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
        }

        // Load dữ liệu nếu là tab users
        if (sectionId === 'users') {
            loadUsers();
        }
    });
});

// Load và hiển thị danh sách người dùng
function loadUsers() {
    fetch('https://my-json-server.typicode.com/phn3191/mockupapi-mystore/users')
        .then(response => response.json())
        .then(users => {
            let html = "";
            users.forEach(user => {
                const roleClass = user.role === 'admin' ? 'badge-success' : 'badge-secondary';
                html += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td><span class="badge ${roleClass}">${user.role}</span></td>
                    <td>
                        <button class="action-button edit-button" title="Sửa">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-button delete-button" title="Xóa">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
                `;
            });
            userList.innerHTML = html || '<tr><td colspan="5" style="text-align:center; padding:20px;">Chưa có người dùng nào</td></tr>';
        })
        .catch(error => {
            console.error("Lỗi khi tải người dùng:", error);
            userList.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px; color:red;">Không thể tải dữ liệu</td></tr>';
        });
}

// Load dữ liệu khi trang được tải
if (productList) {
    loadProducts();
}