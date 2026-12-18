
// ========================================
// QUẢN LÝ MÓN ĂN ADMIN
// ========================================

const dishTableBody = document.getElementById("dishTableBody");
const searchDish = document.getElementById("searchDish");

// ========================================
// PHÂN LOẠI 48 MÓN ĂN BAN ĐẦU
// ========================================

const dishCategories = {};

// 26 món chính
[
    "goi-buoi-tan-trieu",
    "banh-canh-trang-bang",
    "bo-to-tay-ninh",
    "tung-lo-mo",
    "goi-sau-dau",
    "cua-nam-can-hap",
    "bun-nuoc-leo",
    "bun-ca-chau-doc",
    "lau-mam",
    "lau-ca-linh",
    "lau-vit-nau-chao",
    "ca-kho-to",
    "ca-loc-nuong-trui",
    "ca-tai-tuong-chien-xu",
    "canh-chua-ca",
    "thit-kho-nuoc-dua",
    "com-tam",
    "nem-nuong-cai-rang",
    "ga-hap-ruou-buoi",
    "goi-cu-hu-dua",
    "tom-cang-nuong",
    "ca-lang-nau-mang",
    "oc-nui-ba-den",
    "banh-tam-cay-ca-mau",
    "banh-xeo",
    "banh-tam-bi"
].forEach(id => {
    dishCategories[id] = "mon-chinh";
});

// 14 bánh và món ăn vặt
[
    "banh-cong",
    "banh-khot",
    "banh-it-tran",
    "banh-hoi-heo-quay",
    "banh-tet-la-cam",
    "banh-pia",
    "banh-trang-phoi-suong",
    "banh-trang-me",
    "nem-buoi-tay-ninh",
    "nem-lai-vung",
    "banh-ong-soc-trang",
    "banh-la-dua",
    "banh-canh-ben-co",
    "banh-mi-sai-gon"
].forEach(id => {
    dishCategories[id] = "banh";
});

// 8 món ngọt
[
    "che-ba-ba",
    "che-khoai-mon",
    "chuoi-nep-nuong",
    "banh-bo-thot-not",
    "che-thot-not",
    "banh-da-lon",
    "banh-chuoi-hap",
    "suong-sao-nuoc-cot-dua"
].forEach(id => {
    dishCategories[id] = "mon-ngot";
});

// ========================================
// LƯU DỮ LIỆU
// ========================================

function saveAdminDishes(dishes) {
    localStorage.setItem("adminDishes", JSON.stringify(dishes));
}

// ========================================
// CHUẨN HÓA DANH MỤC MÓN ĂN
// ========================================

function normalizeDishes(dishes) {
    let changed = false;

    dishes.forEach(dish => {
        // Bổ sung danh mục cho món chưa được phân loại
        if (
            !dish.danhMuc ||
            dish.danhMuc === "Chưa có danh mục"
        ) {
            const category = dishCategories[dish.id];

            if (category) {
                dish.danhMuc = category;
                changed = true;
            }
        }
    });

    if (changed) {
        saveAdminDishes(dishes);
    }

    return dishes;
}

// ========================================
// LẤY DỮ LIỆU MÓN ĂN
// ========================================

function getAdminDishes() {
    const savedDishes = localStorage.getItem("adminDishes");

    // Nếu đã có dữ liệu trong localStorage
    if (savedDishes !== null) {
        try {
            const dishes = JSON.parse(savedDishes);

            if (Array.isArray(dishes)) {
                if (
                    dishes.length > 0 ||
                    localStorage.getItem("adminDishesInitialized") === "true"
                ) {
                    localStorage.setItem("adminDishesInitialized", "true");

                    return normalizeDishes(dishes);
                }
            }
        } catch (error) {
            console.error("Dữ liệu món ăn không hợp lệ:", error);
        }
    }

    // Khởi tạo 48 món từ foodData
    const dishes = Object.entries(foodData).map(([id, food]) => ({
        id: id,
        ten: food.name,
        diaPhuong: food.location,
        danhMuc: dishCategories[id] || "",
        anh: food.image,
        moTa: food.description,
        nguyenLieu: food.ingredients,
        cachLam: food.instructions
    }));

    saveAdminDishes(dishes);

    localStorage.setItem("adminDishesInitialized", "true");

    return dishes;
}

// ========================================
// HIỂN THỊ DANH SÁCH MÓN ĂN
// ========================================

function displayAdminDishes(keyword = "") {
    if (!dishTableBody) return;

    const dishes = getAdminDishes();

    const filteredDishes = dishes.filter(dish =>
        (dish.ten || "").toLowerCase().includes(keyword.toLowerCase()) ||
        (dish.diaPhuong || "").toLowerCase().includes(keyword.toLowerCase())
    );

    if (filteredDishes.length === 0) {
        dishTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    Không tìm thấy món ăn!
                </td>
            </tr>
        `;
        return;
    }

    dishTableBody.innerHTML = filteredDishes.map((dish, index) => `
        <tr>
            <td>${index + 1}</td>

            <td>
                <img
                    src="../../assets/images/mon-an/${encodeURIComponent(dish.anh || "")}"
                    class="admin-dish-image"
                    alt="${dish.ten || ""}"
                >
            </td>

            <td>${dish.ten || ""}</td>

            <td>${dish.diaPhuong || ""}</td>

            <td>
                <button
                    class="btn-admin-edit"
                    onclick="editAdminDish('${dish.id}')"
                >
                    Sửa
                </button>

                <button
                    class="btn-admin-delete"
                    onclick="deleteAdminDish('${dish.id}')"
                >
                    Xóa
                </button>
            </td>
        </tr>
    `).join("");
}

// ========================================
// TÌM KIẾM
// ========================================

if (searchDish) {
    searchDish.addEventListener("input", function () {
        displayAdminDishes(this.value);
    });
}

// ========================================
// XÓA MÓN ĂN
// ========================================

function deleteAdminDish(id) {
    if (!confirm("Bạn có chắc chắn muốn xóa món ăn này?")) {
        return;
    }

    const dishes = getAdminDishes();

    const updatedDishes = dishes.filter(
        dish => dish.id !== id
    );

    saveAdminDishes(updatedDishes);

    displayAdminDishes(searchDish ? searchDish.value : "");

    alert("Đã xóa món ăn!");
}

// ========================================
// CHỈNH SỬA MÓN ĂN
// ========================================

function editAdminDish(id) {
    window.location.href =
        "them-mon.html?id=" + encodeURIComponent(id);
}

// ========================================
// KHỞI CHẠY
// ========================================

displayAdminDishes();
