const content = document.getElementById('content');

//class sản phẩm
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
  render() {
    return `
        <div class="product">
        <img src="${this.image}" alt="${this.name}" data-product-id="${this.id}">
        <a href="detail.html?id=${this.id}"><h4>${this.name}</h4></a>
        <p class="price">${this.price.toLocaleString()} đ</p>
        <button class="addCartBtn buy-now" data-product-id="${this.id}">Thêm vào giỏ hàng</button>
        </div>
    `
  }
  renderDetail() {
    return `
                        <div class="product-detail">
                            <img src="${this.image}">
                            <div class="product-info">
                                <h2>${this.name}</h2>
                                <p>Giá : ${this.price} đ </p>
                                <p>Danh mục : ${this.category}</p>
                                <p>Mô tả : ${this.description}</p>
                                <button class="addCartBtn buy-now" data-product-id="${this.id}">Mua ngay</button>
                            </div>
                        </div>
        `
  }
}

//Show trang chủ
const productHot = document.getElementById('product-hot');
const productPhone = document.getElementById('product-phone');
const productLaptop = document.getElementById('product-laptop');
if (productHot) {
  fetch('https://my-json-server.typicode.com/phn3191/mockupapi-mystore/products')
    .then(response => response.json())
    .then(data => {
      console.log(data);
      //Show mảng data vào trong thẻ content
      const dataHot = data.filter(p => p.hot == true);
      const dataLaptop = data.filter(p => p.category === "laptop");
      const dataPhone = data.filter(p => p.category === "điện thoại");
      // Show sản phẩm nổi bật
      let html = "";
      dataHot.forEach((item) => {
        const product = new Product(
          item.id,
          item.name,
          item.price,
          item.image,
          item.category,
          item.hot,
          item.description
        )
        html += product.render();
      })
      productHot.innerHTML = html;
      // Show sản phẩm laptop
      html = "";
      dataLaptop.forEach((item) => {
        const product = new Product(
          item.id,
          item.name,
          item.price,
          item.image,
          item.category,
          item.hot,
          item.description
        )
        html += product.render();
      })
      productLaptop.innerHTML = html;
      // show sản phẩm điện thoại
      html = "";
      dataPhone.forEach((item) => {
        const product = new Product(
          item.id,
          item.name,
          item.price,
          item.image,
          item.category,
          item.hot,
          item.description
        )
        html += product.render();
      })
      productPhone.innerHTML = html;
    })
}

// show trang sản phẩm
const productAll = document.getElementById('all-product');
const searchInput = document.getElementById('search-input');
const sortPrice = document.getElementById('sort-price');
let allProductsData = [];
if (productAll) {
  fetch('https://my-json-server.typicode.com/phn3191/mockupapi-mystore/products')
    .then(response => response.json())
    .then(data => {
      console.log(data);
      renderProduct(data, productAll);
      allProductsData = data;
    });
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const keyword = e.target.value.toLowerCase();
      console.log(keyword);
      const filteredProducts = allProductsData.filter(p => p.name.toLowerCase().includes(keyword));
      renderProduct(filteredProducts, productAll);
    })
  };
  if (sortPrice) {
    sortPrice.addEventListener('change', (e) => {
      if (e.target.value === "asc") {
        allProductsData.sort((a, b) => a.price - b.price);
      } else if (e.target.value === "desc") {
        allProductsData.sort((a, b) => b.price - a.price);
      }
      renderProduct(allProductsData, productAll);
    })
  }
}

const renderProduct = (array, theDiv) => {
  let html = "";
  array.forEach((item) => {
    const product = new Product(
      item.id,
      item.name,
      item.price,
      item.image,
      item.category,
      item.hot,
      item.description
    )
    html += product.render();
  })
  theDiv.innerHTML = html;
}

const productDetailDiv = document.getElementById('product-detail');
if (productDetailDiv) {
  //lấy id từ url
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');
  console.log(id);
  fetch(`https://my-json-server.typicode.com/phn3191/mockupapi-mystore/products/${id}`)
    .then(response => response.json())
    .then(item => {
      console.log(item);
      const product = new Product(
        item.id,
        item.name,
        item.price,
        item.image,
        item.category,
        item.hot,
        item.description
      )
      productDetailDiv.innerHTML = product.renderDetail();
    });
}

// Giỏ hàng
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
  }
  
  addItem(product) {
    // tìm sản phẩm có thêm vào giỏ hàng trước đó hay không
    const existingItem = this.items.find(item => item.id === product.id);
    // nếu có trong giỏ hàng thì tăng số lượng
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      // ko có thì đưa object product + số lượng vào giỏ hàng
      this.items.push({ ...product, quantity: 1 })
    }
    // Lưu vào localStorage
    localStorage.setItem('cart', JSON.stringify(this.items));
    // Cập nhật số lượng hiển thị
    this.updateCartCount();
  }
  
  getTotalQuantity() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }
  
  // Thêm method để cập nhật cart-count
  updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
      cartCount.textContent = this.getTotalQuantity();
    }
  }
   save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  removeItem(id) {
    this.items = this.items.filter(item => item.id !== id);
    this.save();
    this.render();
    this.updateCartCount();
  }

  updateQuantity(id, newQty) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      item.quantity = newQty > 0 ? newQty : 1;
      this.save();
      this.render();
      this.updateCartCount();
    }
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
  
  
   render() {
    const table = document.getElementById("cart-table");
    // console.log(table);
    if (!table) return;
    const tbody = table.querySelector("tbody");
    // nếu giỏ hàng giống
    if (this.items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:20px;">Giỏ hàng trống</td></tr>`;
      document.getElementById("cart-total")?.remove();
      return;
    }

    tbody.innerHTML = this.items.map(item => `
      <tr>
        <td><img class="cart-product-img" src="${item.image}" alt="${item.name}" width="80"></td>
        <td>${item.name}</td>
        <td>${item.price.toLocaleString()} đ</td>
        <td><input class="qty-input" type="number" min="1" value="${item.quantity}" data-id="${item.id}"></td>
        <td>${(item.price * item.quantity).toLocaleString()} đ</td>
        <td><button class="btn remove-btn" data-id="${item.id}">Xóa</button></td>
      </tr>
    `).join('');
  

    // Hiển thị tổng tiền
    let totalRow = document.getElementById("cart-total");
    if (!totalRow) {
      totalRow = document.createElement("div");
      totalRow.id = "cart-total";
      totalRow.style.textAlign = "right";
      totalRow.style.marginTop = "20px";
      document.querySelector(".cart-table").after(totalRow);
    }
    totalRow.innerHTML = `<h3>Tổng cộng: ${this.getTotal().toLocaleString()} đ</h3>`;
  }
}

const cart = new Cart();
cart.render();
// Event delegation để bắt sự kiện click vào button addCartBtn
document.addEventListener('click', function (e) {
  // Sửa: kiểm tra class thay vì id
  if (e.target && e.target.classList.contains('addCartBtn')) {
    const productId = e.target.getAttribute('data-product-id');
    fetch(`https://my-json-server.typicode.com/phn3191/mockupapi-mystore/products/${productId}`)
      .then(response => response.json())
      .then(item => {
        const product = new Product(
          item.id,
          item.name,
          item.price,
          item.image,
          item.category,
          item.hot,
          item.description
        )
        cart.addItem(product);
        console.log(cart.items);
        // Hiển thị thông báo thêm thành công (optional)
        alert('Đã thêm sản phẩm vào giỏ hàng!');
      });
  }
}
);

const cartTable = document.getElementById("cart-table");
if (cartTable) {
  cart.render();
}


// Lắng nghe sự kiện "xóa" và "thay đổi số lượng"
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-btn")) {
    const id = e.target.dataset.id;
    cart.removeItem(id);
  }
});

document.addEventListener("input", (e) => {
  if (e.target.classList.contains("qty-input")) {
    const id = e.target.dataset.id;
    const newQty = parseInt(e.target.value);
    cart.updateQuantity(id, newQty);
  }
});



// tạo header để thêm vào các trang
const header = document.createElement('header');
header.innerHTML = `

    <div class="top-bar">
      <div class="container">
      </div>
    </div>
    <div class="main-header">
      <div class="container">
        <div class="logo">
          <i class="fas fa-store"></i>
          <a href="index.html"><span>My Store</span></a>
        </div>
        <nav>
          <ul>
            <li><a href="#"><i class="fas fa-mobile-alt"></i> Điện thoại</a></li>
            <li><a href="#"><i class="fas fa-laptop"></i> Laptop</a></li>
            <li><a href="#"><i class="fas fa-headphones"></i> Phụ kiện</a></li>
            <li><a href="#"><i class="fas fa-envelope"></i> Liên hệ</a></li>
          </ul>
        </nav>
        <div class="search-box">
          <input type="text" placeholder="Tìm kiếm sản phẩm...">
          <i class="fas fa-search"></i>
        </div>
        <div class="cart">
          <i class="fas fa-shopping-cart"></i>
          <a href="cart.html">Giỏ hàng <span id="cart-count" class="badge">0</span></a> 
        </div>
        <div class="user-login">
  <i class="fas fa-user-circle" id="user-icon"></i>
</div>

<!-- Modal Đăng nhập -->
<div id="login-modal" class="modal">
  <div class="modal-content">
    <span class="close">&times;</span>
    <h2><i class="fas fa-user"></i> Đăng nhập</h2>
    <form id="login-form">
      <div class="form-group">
        <label for="login-username">Tên đăng nhập:</label>
        <input type="text" id="login-username" placeholder="Nhập tên đăng nhập" required>
      </div>
      <div class="form-group">
        <label for="login-password">Mật khẩu:</label>
        <input type="password" id="login-password" placeholder="Nhập mật khẩu" required>
      </div>
      <button type="submit" class="login-button">Đăng nhập</button>
    </form>
  </div>
</div>

      </div>
    </div>

`
document.body.prepend(header);

// Cập nhật cart-count ngay khi trang load
cart.updateCartCount();

// tạo footer để thêm vào cuối tất cả các trang
const footer = document.createElement('footer');
footer.innerHTML = `
    <div class="container">
      <div>
        <h4><i class="fas fa-info-circle"></i> Về chúng tôi</h4>
        <ul>
          <li><a href="#"><i class="fas fa-chevron-right"></i> Giới thiệu</a></li>
          <li><a href="#"><i class="fas fa-chevron-right"></i> Tuyển dụng</a></li>
          <li><a href="#"><i class="fas fa-chevron-right"></i> Hệ thống cửa hàng</a></li>
        </ul>
      </div>
      <div>
        <h4><i class="fas fa-life-ring"></i> Hỗ trợ</h4>
        <ul>
          <li><a href="#"><i class="fas fa-chevron-right"></i> Chính sách bảo hành</a></li>
          <li><a href="#"><i class="fas fa-chevron-right"></i> Chính sách đổi trả</a></li>
          <li><a href="#"><i class="fas fa-chevron-right"></i> Hướng dẫn mua hàng</a></li>
        </ul>
      </div>
      <div>
        <h4><i class="fas fa-address-book"></i> Liên hệ</h4>
        <ul>
          <li><a href="#"><i class="fas fa-phone"></i> Hotline: 1800 1234</a></li>
          <li><a href="#"><i class="fas fa-envelope"></i> Email: support@example.com</a></li>
          <li><a href="#"><i class="fab fa-facebook"></i> Facebook Fanpage</a></li>
        </ul>
      </div>
      <div>
        <h4><i class="fas fa-headset"></i> Tổng đài hỗ trợ</h4>
        <ul>
          <li><a href="#"><i class="fas fa-phone-volume"></i> Gọi mua: 19001081</a></li>
          <li><a href="#"><i class="fas fa-exclamation-circle"></i> Khiếu nại: 18000166</a></li>
          <li><a href="#"><i class="fas fa-tools"></i> Bảo hành: 19001111</a></li>
        </ul>
      </div>
      <div class="copyright">
        <i class="fas fa-copyright"></i> 2025 My Store. All rights reserved.
      </div>
    </div>
`
document.body.appendChild(footer);




