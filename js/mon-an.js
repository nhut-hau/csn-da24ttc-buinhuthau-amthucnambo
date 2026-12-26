const searchInput = document.getElementById("searchInput");
let filterButtons = document.querySelectorAll(".filter-btn");
const noResult = document.getElementById("noResult");
const foodList = document.getElementById("foodList");
const sweetFoodList = document.getElementById("sweetFoodList");

let selectedCategory = "all";
// Lấy địa phương được chọn từ trang Địa phương
const params = new URLSearchParams(window.location.search);
const selectedLocation = params.get("diaPhuong");


function loadPublicCategories() {
    const categoryFilters = document.getElementById("categoryFilters");

    if (!categoryFilters) return;

    let categories = [];

    try {
        categories = JSON.parse(
            localStorage.getItem("adminCategories")
        ) || [];
    } catch {
        categories = [];
    }
    // Nếu chưa có danh mục thì sử dụng danh mục mặc định
    if (!Array.isArray(categories) || categories.length === 0) {
        categories = [
            {
                id: "mon-chinh",
                ten: "Món chính"
            },
            {
                id: "banh",
                ten: "Bánh và món ăn vặt"
            },
            {
                id: "mon-ngot",
                ten: "Món ngọt"
            }
        ];
    }

    categoryFilters.innerHTML = `
        <button class="filter-btn active" data-category="all">
            Tất cả
        </button>
    `;

    categories.forEach(category => {
        const button = document.createElement("button");

        button.className = "filter-btn";
        button.dataset.category = category.id;
        button.textContent = category.ten;

        categoryFilters.appendChild(button);
    });

    // Gắn sự kiện lọc cho các nút mới
    filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            filterFoods();
        });
    });
}

// Chuyển nội dung thành văn bản an toàn khi hiển thị
function escapeHTML(value) {
    return String(value || "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Lấy dữ liệu món ăn từ localStorage
function getPublicDishes() {
    const savedDishes = localStorage.getItem("adminDishes");

    if (savedDishes === null) {
        return [];
    }

    try {
        return JSON.parse(savedDishes) || [];
    } catch {
        return [];
    }
}

// Lấy mã món ăn từ đường dẫn chi tiết
function getDishId(item) {
    const link = item.querySelector(".detail-btn, .btn-detail");

    if (!link) return null;

    return new URL(link.href).searchParams.get("mon");
}

// Đồng bộ dữ liệu quản trị với danh sách món ăn
function syncPublicDishes() {
    if (!foodList) return;

    const dishes = getPublicDishes();
    // Nếu chưa có dữ liệu quản trị thì giữ nguyên danh sách món ăn trong HTML
    if (dishes.length === 0 &&
        localStorage.getItem("adminDishes") === null) {
        return;
    }

    // Lấy các món đã có trên HTML
    const existingItems = document.querySelectorAll(".food-item");
    const existingMap = new Map();

    existingItems.forEach(item => {
        const id = getDishId(item);

        if (id) {
            existingMap.set(id, item);
        }
    });

    const savedIds = new Set();

    dishes.forEach(dish => {
        savedIds.add(dish.id);

        let item = existingMap.get(dish.id);

        // Xác định khu vực hiển thị theo danh mục
        const category = dish.danhMuc || (item ? item.dataset.category : "mon-chinh");

        const targetList = category === "mon-ngot"
            ? sweetFoodList
            : foodList;

        // Nếu món chưa có trên HTML thì tạo thẻ mới
        if (!item) {
            item = document.createElement("div");
        }

        // Đưa món vào đúng khu vực
        targetList.appendChild(item);

        item.className = "col-md-6 col-lg-4 food-item";
        item.dataset.category = category;

        item.className = "col-md-6 col-lg-4 food-item";
        item.dataset.category = category;

        item.innerHTML = `
            <div class="food-card">
                <img
                    src="../assets/images/mon-an/${encodeURIComponent(dish.anh)}"
                    alt="${escapeHTML(dish.ten)}"
                    loading="lazy"
                >

                <div class="food-info">
                    <h3>${escapeHTML(dish.ten)}</h3>

                    <div class="food-location">
                        ${escapeHTML(dish.diaPhuong)}
                    </div>

                    <p>${escapeHTML(dish.moTa)}</p>

                    <a
                        href="chi-tiet.html?mon=${encodeURIComponent(dish.id)}"
                        class="detail-btn"
                    >
                        Xem chi tiết
                    </a>
                </div>
            </div>
        `;
    });

    // Xóa những món đã bị xóa trong trang quản trị
    existingItems.forEach(item => {
        const id = getDishId(item);

        if (id && !savedIds.has(id)) {
            item.remove();
        }
    });
}


function filterFoods() {
    const keyword = searchInput.value.toLowerCase().trim();

    const foodItems = document.querySelectorAll(".food-item");

    let count = 0;

    foodItems.forEach(item => {
        const name = item.querySelector("h3").textContent.toLowerCase();

        const location = item.querySelector(".food-location")
            .textContent.trim().toLowerCase();

        const description = item.querySelector(".food-info p")
            .textContent.toLowerCase();

        const category = item.dataset.category;

        const matchKeyword =
            name.includes(keyword) ||
            location.includes(keyword) ||
            description.includes(keyword);

        const matchCategory =
            selectedCategory === "all" ||
            selectedCategory === category;
        const matchLocation =
            !selectedLocation ||
            location === selectedLocation.trim().toLowerCase();

        if (matchKeyword && matchCategory && matchLocation) {
            item.style.display = "";
            count++;
        } else {
            item.style.display = "none";
        }
    });

    noResult.style.display = count === 0 ? "block" : "none";
}

// Sự kiện tìm kiếm
searchInput.addEventListener("input", filterFoods);

// Sự kiện lọc danh mục
filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterFoods();
    });
});


loadPublicCategories();
syncPublicDishes();
filterFoods();