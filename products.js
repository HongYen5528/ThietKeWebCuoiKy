
const products = [
    {
        id: 1,
        name: "THỨC ĂN HẠT CLASSIC PETS CHO CHÓ TRƯỞNG THÀNH - VỊ BÒ",
        category: "Thức ăn",
        price: 23000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvANRqYUg1pWqB-omQD-8d3XGHfyihL5ULzbUG9nb6CRwnNBt85mZSc6M&s=10",
        description: "Thức ăn Classic Pets dành cho chó trưởng thành, đảm bảo cún cưng của bạn sẽ bị hấp dẫn và yêu thích hương vị của sản phẩm. (Bịch 400g) <br><br> Đặc điểm nổi bật của thức ăn Classic Pets: <br> - Giúp chó có hệ miễn dịch khỏe mạnh. <br> - Làn da khỏe mạnh và bộ lông óng mượt. <br> - Phát triển trí não. <br> - Năng lượng tối ưu. <br> - Xương và răng chắc khỏe. <br> - Giảm mảng bám và cao răng.",
        emoji: "🐶"
    },
    {
        id: 2,
        name: "THỨC ĂN HẠT CLASSIC PETS CHO CHÓ CON - VỊ SỮA",
        category: "Thức ăn",
        price: 28000,
        image: "https://fagopet.vn/storage/xt/wx/xtwxmnyniktp29skmrm9ynlej40e_classic-pets-400g_(3).webp",
        description: "(Bịch 400g)<br>Đặc điểm nổi bật :<br>- Hệ thống tiêu hóa khỏe mạnh và khả năng tiêu hóa tốt.<br>- Protein , Canxi , Photpho : giúp phát triển cơ bắp , xương và răng trong giai đoạn tăng trưởng. <br>- Vitamin E và Selen : giúp tăng cường hệ miễn dịch. <br>-Omega 3&6 : giúp cho da và lông phát triển tốt.",
        emoji: "🐶"
    },
    {
        id: 3,
        name: "THỨC ĂN HẠT Me-O KITTEN CHO MÈO - VỊ CÁ BIỂN",
        category: "Thức ăn",
        price: 44000,
        image: "https://fexafkqzpbzjcupvbfhe.supabase.co/storage/v1/object/public/product-images/products/868552b0-3e5a-4fae-bfd6-15d61fd48eec/1862b81c-274c-4254-bc73-6372da73a547/h-t-cho-m-o-con-me-o-kitten-v-c-bi-n-paddy-pet-sho.png",
        description: "(Bịch 400g)<br>- Công thức chứa sữa tách béo, hỗ trợ sự phát triển toàn diện cho mèo con.<br>- Chất đạm từ sữa và cá biển hỗ trợ sự tăng trưởng của mèo con.<br>- DHA giúp ích cho sự phát triển của não bộ.<br>- Prebiotics hỗ trợ hoạt động hệ tiêu hóa còn non yếu của mèo con.<br>- Taurine giúp tăng cường chức năng thị giác và cải thiện thị lực.<br>- Vitamin C và E giúp tăng cường hệ miễn dịch.<br>- Canxi, Photpho và Vitamin D giúp xương răng chắc khỏe.<br>- Omega 3 & 6 kết hợp với Kẽm và Biotin hỗ trợ chăm sóc da và lông óng mượt",
        emoji: "🐱"
    },
    {
        id: 4,
        name: "THỨC ĂN PATE Me-O DELITE CHO MÈO - VỊ CÁ NGỪ ĐẠI DƯƠNG",
        category: "Thức ăn",
        price: 19000,
        image: "https://pethouse.com.vn/wp-content/uploads/2022/10/bd1056002b37b1b51447dcbb70e89639.jpg",
        description: "(Gói 70g)<br>Pate Me-O Delite với hương vị cá ngừ đại dương thơm ngon chắc chắn sẽ chiếm được cảm tình của các boss. Kết hợp với các nguyên liệu từ thịt, sản phẩm sẽ đem lại sự bùng nổ trong hương vị, khiến các bé mèo ăn hoài không chán. Hàm lượng dinh dưỡng của Pate được cân chỉnh chính xác, cung cấp đủ năng lượng nhưng không gây thừa cân béo phì cho mèo.",
        emoji: "🐱"
    },
    {
        id: 5,
        name: "ÁO GILE LÔNG CỪU CHO CHÓ",
        category: "Quần áo",
        price: 125000,
        image: "images/Aolongcuucuacho.jpg",
        description: "(Bé từ 7 - 9 kg)<br>• Chất liệu: Vải lông cừu nhân tạo (fleece/sherpa) hoặc nỉ nhung mềm mại, có khả năng giữ ấm tốt. <br> • Thiết kế: Dáng sát nách (gile) dễ mặc, phần cổ và nách được may viền bo màu be giúp ôm gọn cơ thể cún mà không gây vướng víu khi vận động.",
        emoji: "🐾"
    },
    {
        id: 6,
        name: "ÁO GILE LÔNG CỪU CHO MÈO",
        category: "Quần áo",
        price: 95000,
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-8225f-mhg2o0z23aww96",
        description: "(Bé từ 5.5 - 7.5 kg)<br>• Chất liệu: Vải lông cừu nhân tạo (fleece/sherpa) hoặc nỉ nhung mềm mại, có khả năng giữ ấm tốt. <br> • Thiết kế: Dáng sát nách (gile) dễ mặc, phần cổ và nách được may viền bo màu be giúp ôm gọn cơ thể mèo mà không gây vướng víu khi vận động.",
        emoji: "🐾"
    },
    {
        id: 7,
        name: "VÁY BÁNH BÈO CÔNG CHÚA CHO CHÓ MÈO - HỌA TIẾT REN NƠ",
        category: "Quần áo",
        price: 99000,
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mvpi62o6a5fnc3.webp",
        description: "(Bé từ 3 - 6 kg)<br>- Chất liệu: Vải thun.<br>- Kiểu dáng: Váy dáng xòe, bèo nhún.<br>- Thiết kế: Cổ viền ren, phối nơ trang trí.<br>- Họa tiết: Hoa nhí đáng yêu.<br>- Đối tượng sử dụng: Chó, mèo và thú cưng có kích thước phù hợp.<br>- Phong cách: Công chúa, dịu dàng, đáng yêu.<br>- Công dụng: Làm đẹp, mặc hằng ngày, đi chơi và chụp ảnh cho thú cưng.",
        emoji: "🐾"
    },
    {
        id: 8,
        name: "ÁO ẤM CHO CHÓ MÈO KIỂU DÁNH BÓNG CHÀY - KIỂU CÚC BẤM",
        category: "Quần áo",
        price: 85000,
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mszrj7e6l62v27.webp",
        description: "(Bé từ 6 - 8 kg)<br>- Chất liệu nỉ bông cao cấp: Mềm mại, nhẹ nhàng, tạo cảm giác dễ chịu khi tiếp xúc với da và lông thú cưng.<br>- Khả năng giữ ấm tốt: Lớp nỉ bông giúp giữ nhiệt, phù hợp cho chó mèo sử dụng vào mùa lạnh hoặc thời tiết se lạnh.<br>- Thiết kế bomber thời trang: Kiểu dáng trẻ trung, đáng yêu, giúp Boss luôn nổi bật và dễ thương khi mặc.<br>- Cúc bấm tiện lợi: Dễ dàng mặc vào và tháo ra, phù hợp với cả những bé không thích mặc quần áo.<br>- Phù hợp nhiều giống chó mèo nhỏ và vừa: Poodle, Pomeranian, Phốc Sóc, Chihuahua, Bichon, mèo Anh lông ngắn và nhiều giống thú cưng khác.<br>- Đa dạng hoàn cảnh sử dụng: Mặc ở nhà, đi dạo, đi chơi, đi du lịch, chụp ảnh hoặc làm quà tặng cho thú cưng.",
        emoji: "🐾"
    },
    {
        id: 9,
        name: "VÒNG CỔ THỜI TRANG CHO THÚ CƯNG",
        category: "Phụ kiện",
        price: 45000,
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-moglh2g21ki190@resize_w900_nl.webp",
        description: "(Bé dưới 7kg)<br>- Chất liệu: Lõi bằng nhựa phủ 1 lớp mạ màu vàng ánh kim giúp sản phẩm không quá nặng nhưng vẫn mang 1 nét sang trọng chảnh cho thú cưng.<br>- Phần Mắt xích to có kích thước: 32cm x 2cm (có thể nối tháo mắt xích linh hoạt để tùy chình độ dài của dây).<br>- Với các bé size lớn các bạn có thể mua 2 dây để nối độ dài của vòng cho hợp với bé",
        emoji: "🎀"
    },
    {
        id: 10,
        name: "DÂY DẮT CHÓ MÈO ĐI DẠO",
        category: "Phụ kiện",
        price: 88000,
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mefdfbxi1jpiba.webp",
        description: "(Bé từ 7 - 11 kg) <br>- Họa tiết caro mang đến vẻ ngoài thời trang và sành điệu. <br>- Dây dắt giúp dẫn chó đi dạo trở nên dễ dàng. <br>- Vòng và kẹp kim loại bền bỉ, chắc chắn. <br>- Sọc phản quang giúp dễ dàng nhận biết vào ban đêm. <br>- Lớp lưới và đệm mềm mại, thoáng khí mang lại sự thoải mái. <br>- Phù hợp cho chó cỡ nhỏ, vừa và mèo lớn, chẳng hạn như Chihuahua, Poodle, Bulldog Pháp và Terrier.",
        emoji: "🎀"
    },
    {
        id: 11,
        name: "BALO PHI HÀNH GIA TRONG SUỐT CHO THÚ CƯNG",
        category: "Phụ kiện",
        price: 199000,
        image: "https://down-vn.img.susercontent.com/file/7935826ec055043838687ecdd5a08d2d@resize_w900_nl.webp",
        description: "(Bé dưới 7kg)- Chất liệu: Nhựa cao cấp PVC.<br>- Kích thước: 33*28*42cm.<br>- Balo Phi Hành Gia Cho Chó Mèo có thiết kế thông minh, thông thoáng giúp cho thú cưng của bạn thoải mái và an toàn khi di chuyển.<br>-Vòm kính có thể thay thế bằng lưới nhựa và phù hợp với nhu cầu của bạn.<br>-Lưới nhựa tặng kèm ngay bên trong Balo phi hành gia mà bạn không cần phải mua thêm.",
        emoji: "🎀"
    },
    {
        id: 12,
        name: "THẢM ĐỆM NGỦ CHO CHÓ MÈO",
        category: "Phụ kiện",
        price: 370000,
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-7rbmn-lnsvwj5z7va6e6.webp",
        description: "Chất liệu: vải nhung cộng với bông, siêu mềm và siêu ấm.<br>- Cảm giác thoải mái, thú cưng thích ngủ trên đó.<br>- Màu sắc tinh khiết với thiết kế dễ thương, nó là một chiếc giường đẹp mắt.<br>- Di động và nhẹ. Dễ dàng làm sạch và rửa.<br>- Chất liệu không độc hại, không có mùi, vật nuôi sẽ dễ dàng điều chỉnh theo nó.",
        emoji: "🎀"
    }
];

const fallbackImage =
    "https://hoangphucphoto.com/wp-content/uploads/2024/09/anh-cho-meo-2.webp";

// ĐỊNH DẠNG TIỀN
function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "₫";
}

// LẤY GIỎ HÀNG
function getCart() {
    return JSON.parse(localStorage.getItem("yandn-cart") || "[]");
}

// LƯU GIỎ HÀNG
function saveCart(cart) {
    localStorage.setItem("yandn-cart", JSON.stringify(cart));
    updateCartCount();
}

// CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG
function updateCartCount() {
    const total = getCart().reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    $("#cart-count").text(total);
}

// THÊM SẢN PHẨM
function addToCart(id) {
    let cart = getCart();

    let item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart(cart);

    alert("💗 Đã thêm sản phẩm vào giỏ hàng!");
}

// TẠO THẺ SẢN PHẨM
function createProductCard(product) {

    return `
        <div class="col-sm-6 col-lg-3">

            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        onerror="this.onerror=null;this.src='${fallbackImage}'"
                        alt="${product.name}">

                    <button class="product-heart" type="button"
                        aria-label="Yêu thích">
                        ♡
                    </button>

                </div>

                <div class="product-info">

                    <span class="product-tag">
                        ${product.category}
                    </span>

                    <h5 class="mt-3">
                        ${product.name}
                    </h5>

                    <div class="d-flex justify-content-between align-items-center">

                        <span class="price">
                            ${formatMoney(product.price)}
                        </span>

                        <button
                            class="btn btn-paw btn-sm add-cart"
                            data-id="${product.id}">
                            <i class="bi bi-bag-plus"></i>
                        </button>

                    </div>

                    <a href="product-detail.html?id=${product.id}"
                       class="small d-block mt-3">
                        Xem chi tiết <i class="bi bi-arrow-right"></i>
                    </a>

                </div>

            </div>

        </div>
    `;
}

// HIỂN THỊ SẢN PHẨM
$(document).ready(function () {

    updateCartCount();

    // SẢN PHẨM NỔI BẬT
    if ($("#featured-products").length) {

        $("#featured-products").html(
            products.slice(0, 4).map(createProductCard).join("")
        );

    }

    // TRANG TẤT CẢ SẢN PHẨM
    if ($("#product-list").length) {

        const params = new URLSearchParams(location.search);

        if (params.get("category")) {
            $("#category-filter").val(params.get("category"));
        }

        function renderProducts() {

            let list = [...products];

            const keyword = $("#search-product").val().toLowerCase();
            const category = $("#category-filter").val();
            const sort = $("#sort-product").val();

            list = list.filter(product => {

                const matchName =
                    product.name.toLowerCase().includes(keyword);

                const matchCategory =
                    !category || product.category === category;

                return matchName && matchCategory;
            });

            if (sort === "asc") {
                list.sort((a, b) => a.price - b.price);
            }

            if (sort === "desc") {
                list.sort((a, b) => b.price - a.price);
            }

            $("#product-list").html(
                list.length
                    ? list.map(createProductCard).join("")
                    : `<div class="col-12">
                        <div class="empty-state">
                            <div class="empty-icon">🐱</div>
                            <h4>Không tìm thấy sản phẩm!</h4>
                            <p>Thử tìm kiếm với từ khóa khác nhé.</p>
                        </div>
                    </div>`
            );
        }

        $("#search-product").on("input", renderProducts);
        $("#category-filter").on("change", renderProducts);
        $("#sort-product").on("change", renderProducts);

        renderProducts();
    }

    // CHI TIẾT SẢN PHẨM
    if ($("#product-detail").length) {

        const id = Number(
            new URLSearchParams(location.search).get("id")
        ) || 1;

        const product = products.find(p => p.id === id);

        if (product) {

            $("#product-detail").html(`
                <div class="col-md-6">

                    <img
                        src="${product.image}"
                        onerror="this.onerror=null;this.src='${fallbackImage}'"
                        class="img-fluid rounded-4"
                        alt="${product.name}">

                </div>

                <div class="col-md-6">

                    <span class="product-tag">
                        ${product.category}
                    </span>

                    <h1 class="fw-bold mt-3">
                        ${product.name}
                    </h1>

                    <p class="price fs-3">
                        ${formatMoney(product.price)}
                    </p>

                    <p>${product.description}</p>

                    <div class="sticker mb-3">
                        ${product.emoji} Y & N lựa chọn
                    </div>

                    <button
                        class="btn btn-paw btn-lg add-cart"
                        data-id="${product.id}">
                        <i class="bi bi-bag-heart"></i>
                        Thêm vào giỏ hàng
                    </button>

                </div>
            `);

        } else {
            $("#product-detail").html(
                "<p>Sản phẩm không tồn tại.</p>"
            );
        }
    }

    // GIỎ HÀNG
    if ($("#cart-items").length) {

        function renderCart() {

            let cart = getCart();
            let total = 0;

            if (cart.length === 0) {

                $("#cart-items").html(`
                    <div class="empty-state">
                        <div class="empty-icon">🛍️</div>
                        <h3>Giỏ hàng đang trống</h3>
                        <p>Hãy chọn những món quà xinh xắn cho bé nhé!</p>
                        <a href="products.html" class="btn btn-paw">
                            Mua sắm ngay
                        </a>
                    </div>
                `);

                $("#cart-total").text("0₫");
                return;
            }

            let html = "";

            cart.forEach(item => {

                const product = products.find(
                    p => p.id === item.id
                );

                if (!product) return;

                total += product.price * item.quantity;

                html += `
                    <div class="cart-row d-flex align-items-center gap-3 flex-wrap">

                        <img
                            src="${product.image}"
                            onerror="this.onerror=null;this.src='${fallbackImage}'"
                            alt="${product.name}">

                        <div class="flex-grow-1">

                            <h6 class="fw-bold">
                                ${product.name}
                            </h6>

                            <span class="price">
                                ${formatMoney(product.price)}
                            </span>

                        </div>

                        <input
                            type="number"
                            min="1"
                            value="${item.quantity}"
                            class="form-control quantity-input"
                            style="width:80px"
                            data-id="${product.id}">

                        <button
                            class="btn btn-outline-danger remove-cart"
                            data-id="${product.id}">
                            Xóa
                        </button>

                    </div>
                `;
            });

            $("#cart-items").html(html);
            $("#cart-total").text(formatMoney(total));
        }

        renderCart();

        // THAY ĐỔI SỐ LƯỢNG
        $(document).on("change", ".quantity-input", function () {

            const id = Number($(this).data("id"));
            const quantity = Math.max(1, Number($(this).val()) || 1);

            let cart = getCart();

            const item = cart.find(p => p.id === id);

            if (item) {
                item.quantity = quantity;
            }

            saveCart(cart);
            renderCart();
        });

        // XÓA SẢN PHẨM
        $(document).on("click", ".remove-cart", function () {

            const id = Number($(this).data("id"));

            let cart = getCart().filter(
                p => p.id !== id
            );

            saveCart(cart);
            renderCart();
        });

        // ĐẶT HÀNG MÔ PHỎNG
        $("#checkout").on("click", function () {

            if (getCart().length === 0) {
                alert("Giỏ hàng đang trống!");
                return;
            }

            alert(
                "💗 Cảm ơn bạn đã lựa chọn Y & N! "+
                "Đây chỉ là đặt hàng mô phỏng."
            );

            localStorage.removeItem("yandn-cart");

            updateCartCount();
            renderCart();
        });
    }

});

// XỬ LÝ NÚT THÊM GIỎ HÀNG TRÊN MỌI TRANG
$(document).on("click", ".add-cart", function () {

    const id = Number($(this).data("id"));

    if (id) {
        addToCart(id);
    }

});
