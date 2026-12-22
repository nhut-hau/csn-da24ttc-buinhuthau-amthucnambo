const locationList = document.getElementById("locationList");

// Mô tả các địa phương đã có
const locationDescriptions = {
    "Trà Vinh": "Nổi bật với những món ăn mang nét giao thoa văn hóa Kinh, Khmer và Hoa.",
    "Bến Tre": "Được biết đến với các đặc sản từ dừa, mang hương vị đặc trưng của miền sông nước.",
    "Sóc Trăng": "Nổi tiếng với bánh pía và nhiều món ăn đặc sắc mang dấu ấn văn hóa Khmer.",
    "Tiền Giang": "Có nhiều món ngon dân dã và các loại trái cây miệt vườn.",
    "An Giang": "Mang nét ẩm thực đa dạng với nhiều món ăn đặc trưng của địa phương.",
    "Cần Thơ": "Có nhiều món ngon gắn liền với đời sống sông nước.",
    "Đồng Nai": "Có nền ẩm thực phong phú với nhiều món ăn dân dã và đặc sản địa phương.",
    "Tây Ninh": "Nổi bật với những món ăn mang hương vị riêng của vùng đất địa phương.",
    "Cà Mau": "Được biết đến với các món ăn từ thủy sản và đặc sản vùng đất cực Nam.",
    "Vĩnh Long": "Có nhiều món bánh và đặc sản mang đậm nét ẩm thực miền Tây."
};

// Lấy danh sách địa phương
function getLocations() {
    let locations = [];

    // Lấy địa phương mặc định từ dữ liệu món ăn
    Object.values(foodData).forEach(dish => {
        const name = (dish.location || "").trim();

        if (
            name &&
            name !== "Nam Bộ" &&
            name !== "Miền Tây" &&
            !locations.some(location =>
                location.toLowerCase() === name.toLowerCase()
            )
        ) {
            locations.push(name);
        }
    });

    // Bổ sung địa phương từ Admin
    try {
        const savedLocations = JSON.parse(
            localStorage.getItem("adminLocations")
        );

        if (Array.isArray(savedLocations)) {
            savedLocations.forEach(name => {
                if (
                    name &&
                    !locations.some(location =>
                        location.toLowerCase() === name.toLowerCase()
                    )
                ) {
                    locations.push(name);
                }
            });
        }
    } catch (error) {
        console.error("Lỗi đọc địa phương:", error);
    }

    // Bổ sung địa phương từ món ăn được quản trị
    try {
        const savedDishes = JSON.parse(
            localStorage.getItem("adminDishes")
        );

        if (Array.isArray(savedDishes)) {
            savedDishes.forEach(dish => {
                const name = (dish.diaPhuong || "").trim();

                if (
                    name &&
                    !locations.some(location =>
                        location.toLowerCase() === name.toLowerCase()
                    )
                ) {
                    locations.push(name);
                }
            });
        }
    } catch (error) {
        console.error("Lỗi đọc món ăn:", error);
    }

    return locations;
}

// Đếm số món ăn của từng địa phương
function countDishes(locationName) {
    try {
        const dishes = JSON.parse(
            localStorage.getItem("adminDishes")
        ) || [];

        return dishes.filter(dish =>
            (dish.diaPhuong || "").trim().toLowerCase() ===
            locationName.toLowerCase()
        ).length;

    } catch (error) {
        return 0;
    }
}

// Hiển thị danh sách địa phương
function displayLocations() {
    if (!locationList) return;

    const locations = getLocations();

    if (locations.length === 0) {
        locationList.innerHTML = `
            <div class="col-12">
                <p class="text-center">
                    Chưa có địa phương nào được cập nhật.
                </p>
            </div>
        `;
        return;
    }

    locationList.innerHTML = locations.map((name, index) => {

        const description = locationDescriptions[name] ||
            "Khám phá những món ăn mang hương vị đặc trưng của địa phương này.";

        const count = countDishes(name);

        return `
            <div class="col-md-6 col-lg-4">
                <div class="local-card">
                    <div class="local-number">
                        ${String(index + 1).padStart(2, "0")}
                    </div>

                    <h3>${escapeHTML(name)}</h3>

                    <p>${escapeHTML(description)}</p>

                    <p class="local-count">
                        ${count} món ăn
                    </p>

                    <a href="mon-an.html?diaPhuong=${encodeURIComponent(name)}">
                        Khám phá món ăn →
                    </a>
                </div>
            </div>
        `;
    }).join("");
}

// Bảo vệ nội dung hiển thị
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Khởi chạy
displayLocations();
