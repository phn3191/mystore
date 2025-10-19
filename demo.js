render() {
        const cartContainer = document.getElementById('cart-container');
        if (!cartContainer) return;
        
        if (this.items.length === 0) {
            cartContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <h3>Giỏ hàng của bạn đang trống</h3>
                    <p>Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm!</p>
                    <a href="product.html" class="btn-primary">Mua sắm ngay</a>
                </div>
            `;
            return;
        }
        
        let html = `
            <div class="cart-content">
                <div class="cart-header">
                    <h2>Giỏ hàng của bạn (${this.getTotalQuantity()} sản phẩm)</h2>
                    <button class="btn-clear-cart" onclick="cart.clearCart()">
                        <span>🗑️</span> Xóa tất cả
                    </button>
                </div>
                <div class="cart-table-wrapper">
                    <table class="cart-table">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Hình ảnh</th>
                                <th>Sản phẩm</th>
                                <th>Đơn giá</th>
                                <th>Số lượng</th>
                                <th>Thành tiền</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        this.items.forEach((item, index) => {
            html += `
                <tr class="cart-item" data-id="${item.id}">
                    <td class="text-center"><strong>${index + 1}</strong></td>
                    <td>
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    </td>
                    <td>
                        <div class="cart-item-info">
                            <a href="detail.html?id=${item.id}" class="cart-item-name">${item.name}</a>
                            <p class="cart-item-category">${item.category}</p>
                        </div>
                    </td>
                    <td class="price">${item.price.toLocaleString('vi-VN')} đ</td>
                    <td>
                        <div class="quantity-control">
                            <button class="qty-btn qty-minus" onclick="cart.decreaseQuantity(${item.id})" title="Giảm">
                                <span>−</span>
                            </button>
                            <input 
                                type="number" 
                                value="${item.quantity}" 
                                min="1" 
                                max="99"
                                class="qty-input"
                                onchange="cart.updateQuantity(${item.id}, parseInt(this.value) || 1)"
                            >
                            <button class="qty-btn qty-plus" onclick="cart.increaseQuantity(${item.id})" title="Tăng">
                                <span>+</span>
                            </button>
                        </div>
                    </td>
                    <td class="price total-price">
                        <strong>${(item.price * item.quantity).toLocaleString('vi-VN')} đ</strong>
                    </td>
                    <td class="text-center">
                        <button class="btn-edit" onclick="openEditModal(${item.id})" title="Sửa">
                            <span>✏️</span>
                        </button>
                        <button class="btn-remove" onclick="cart.removeItem(${item.id})" title="Xóa">
                            <span>🗑️</span>
                        </button>
                    </td>
                </tr>
            `;
        });
        
        html += `
                        </tbody>
                    </table>
                </div>
                <div class="cart-summary">
                    <div class="cart-summary-content">
                        <div class="summary-row">
                            <span>Tạm tính:</span>
                            <span class="summary-value">${this.getTotal().toLocaleString('vi-VN')} đ</span>
                        </div>
                        <div class="summary-row">
                            <span>Phí vận chuyển:</span>
                            <span class="summary-value free">Miễn phí</span>
                        </div>
                        <div class="summary-divider"></div>
                        <div class="summary-row total-row">
                            <span>Tổng cộng:</span>
                            <span class="total-price-large">${this.getTotal().toLocaleString('vi-VN')} đ</span>
                        </div>
                    </div>
                    <div class="cart-actions">
                        <a href="product.html" class="btn-continue">
                            <span>←</span> Tiếp tục mua sắm
                        </a>
                        <button class="btn-checkout" onclick="checkout()">
                            Thanh toán <span>→</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        cartContainer.innerHTML = html;
    }
}