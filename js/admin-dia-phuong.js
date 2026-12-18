// ========================================
// QUẢN LÝ ĐỊA PHƯƠNG
// ========================================

const locationForm = document.getElementById("locationForm");
const locationName = document.getElementById("locationName");
const locationTableBody = document.getElementById("locationTableBody");
const locationMessage = document.getElementById("locationMessage");

// Lấy danh sách món ăn
function getDishes() {
    try {
        return JSON.parse(localStorage.getItem("adminDishes")) || [];
    } catch {
        return [];
    }
}

// Lưu danh sách món ăn
function saveDishes(dishes) {
    localStorage.setItem("adminDishes", JSON.stringify(dishes));
}

// Lấy danh sách địa phương
function getLocations() {
    try {
        return JSON.parse(localStorage.getItem("adminLocations")) || [];
    } catch {
        return [];
    }
}

// Lưu danh sách địa phương
function saveLocations(locations) {
    localStorage.setItem("adminLocations", JSON.stringify(locations));
}

// Khởi tạo địa phương từ dữ liệu món ăn nếu chưa có
function initializeLocations() {
    if (localStorage.getItem("adminLocations") !== null) {
        return;
    }

    const dishes = getDishes();

    const locations = [
        ...new Set(
            dishes
                .map(dish => dish.diaPhuong?.trim())
                .filter(Boolean)
        )
    ];

    saveLocations(locations);
}

// Hiển thị danh sách địa phương
function renderLocations() {
    const locations = getLocations();
    const dishes = getDishes();

    locationTableBody.innerHTML = "";

    locations.forEach((location, index) => {
        const dishCount = dishes.filter(
            dish => dish.diaPhuong === location
        ).length;

        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        numberCell.textContent = index + 1;

        const nameCell = document.createElement("td");
        nameCell.textContent = location;

        const countCell = document.createElement("td");
        countCell.textContent = dishCount;

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Sửa";
        editButton.className = "btn-edit";
        editButton.addEventListener("click", () => editLocation(location));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Xóa";
        deleteButton.className = "btn-delete";
        deleteButton.addEventListener("click", () => deleteLocation(location));

        actionCell.append(editButton, deleteButton);

        row.append(numberCell, nameCell, countCell, actionCell);

        locationTableBody.appendChild(row);
    });
}

// Thêm địa phương
locationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = locationName.value.trim();

    if (!name) return;

    const locations = getLocations();

    const existed = locations.some(
        location => location.toLowerCase() === name.toLowerCase()
    );

    if (existed) {
        locationMessage.textContent = "Địa phương này đã tồn tại.";
        return;
    }

    locations.push(name);

    saveLocations(locations);

    locationForm.reset();
    locationMessage.textContent = "Thêm địa phương thành công!";

    renderLocations();
});

// Chỉnh sửa địa phương
function editLocation(oldName) {
    const newName = prompt("Nhập tên địa phương mới:", oldName);

    if (newName === null) return;

    const name = newName.trim();

    if (!name) {
        alert("Tên địa phương không được để trống.");
        return;
    }

    const locations = getLocations();

    const existed = locations.some(
        location =>
            location !== oldName &&
            location.toLowerCase() === name.toLowerCase()
    );

    if (existed) {
        alert("Tên địa phương này đã tồn tại.");
        return;
    }

    const index = locations.indexOf(oldName);

    if (index === -1) return;

    locations[index] = name;
    saveLocations(locations);

    // Cập nhật địa phương trong dữ liệu món ăn
    const dishes = getDishes();

    dishes.forEach(dish => {
        if (dish.diaPhuong === oldName) {
            dish.diaPhuong = name;
        }
    });

    saveDishes(dishes);

    renderLocations();

    alert("Cập nhật địa phương thành công!");
}

// Xóa địa phương
function deleteLocation(name) {
    const dishes = getDishes();

    const used = dishes.some(
        dish => dish.diaPhuong === name
    );

    if (used) {
        alert("Không thể xóa địa phương đang có món ăn sử dụng.");
        return;
    }

    if (!confirm(`Bạn có chắc muốn xóa địa phương "${name}"?`)) {
        return;
    }

    const locations = getLocations().filter(
        location => location !== name
    );

    saveLocations(locations);

    renderLocations();

    alert("Đã xóa địa phương!");
}

// Khởi chạy
initializeLocations();
renderLocations();