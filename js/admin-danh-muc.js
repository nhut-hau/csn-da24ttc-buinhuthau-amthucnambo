// ========================================
// QUẢN LÝ DANH MỤC MÓN ĂN
// ========================================

const categoryForm = document.getElementById("categoryForm");
const categoryName = document.getElementById("categoryName");
const categoryTableBody = document.getElementById("categoryTableBody");
const categoryMessage = document.getElementById("categoryMessage");

// Lấy danh sách món ăn
function getDishes() {
    try {
        return JSON.parse(localStorage.getItem("adminDishes")) || [];
    } catch {
        return [];
    }
}

// Lấy danh sách danh mục
function getCategories() {
    try {
        return JSON.parse(localStorage.getItem("adminCategories")) || [];
    } catch {
        return [];
    }
}

// Lưu danh sách danh mục
function saveCategories(categories) {
    localStorage.setItem("adminCategories", JSON.stringify(categories));
}

// Khởi tạo danh mục ban đầu
function initializeCategories() {
    if (localStorage.getItem("adminCategories") !== null) {
        return;
    }

    const categories = [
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

    // Giữ lại các danh mục khác đang được món ăn sử dụng
    const dishes = getDishes();

    dishes.forEach(dish => {
        const id = dish.danhMuc;

        if (id && !categories.some(category => category.id === id)) {
            categories.push({
                id: id,
                ten: id
            });
        }
    });

    saveCategories(categories);
}

// Tạo mã danh mục từ tên
function createCategoryId(name) {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "d")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

// Hiển thị danh sách danh mục
function renderCategories() {
    const categories = getCategories();
    const dishes = getDishes();

    categoryTableBody.innerHTML = "";

    categories.forEach((category, index) => {
        const dishCount = dishes.filter(
            dish => dish.danhMuc === category.id
        ).length;

        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        numberCell.textContent = index + 1;

        const nameCell = document.createElement("td");
        nameCell.textContent = category.ten;

        const countCell = document.createElement("td");
        countCell.textContent = dishCount;

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Sửa";
        editButton.className = "btn-edit";
        editButton.addEventListener("click", () => {
            editCategory(category.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Xóa";
        deleteButton.className = "btn-delete";
        deleteButton.addEventListener("click", () => {
            deleteCategory(category.id);
        });

        actionCell.append(editButton, deleteButton);

        row.append(numberCell, nameCell, countCell, actionCell);

        categoryTableBody.appendChild(row);
    });
}

// Thêm danh mục
categoryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = categoryName.value.trim();

    if (!name) return;

    const categories = getCategories();

    const existed = categories.some(
        category => category.ten.toLowerCase() === name.toLowerCase()
    );

    if (existed) {
        categoryMessage.textContent = "Danh mục này đã tồn tại.";
        return;
    }

    const id = createCategoryId(name);

    if (!id || categories.some(category => category.id === id)) {
        categoryMessage.textContent = "Không thể tạo mã danh mục. Hãy thử tên khác.";
        return;
    }

    categories.push({
        id: id,
        ten: name
    });

    saveCategories(categories);

    categoryForm.reset();
    categoryMessage.textContent = "Thêm danh mục thành công!";

    renderCategories();
});

// Chỉnh sửa tên danh mục
function editCategory(id) {
    const categories = getCategories();

    const category = categories.find(item => item.id === id);

    if (!category) return;

    const newName = prompt("Nhập tên danh mục mới:", category.ten);

    if (newName === null) return;

    const name = newName.trim();

    if (!name) {
        alert("Tên danh mục không được để trống.");
        return;
    }

    const existed = categories.some(
        item =>
            item.id !== id &&
            item.ten.toLowerCase() === name.toLowerCase()
    );

    if (existed) {
        alert("Tên danh mục này đã tồn tại.");
        return;
    }

    category.ten = name;

    saveCategories(categories);

    renderCategories();

    alert("Cập nhật danh mục thành công!");
}

// Xóa danh mục
function deleteCategory(id) {
    const dishes = getDishes();

    const used = dishes.some(
        dish => dish.danhMuc === id
    );

    if (used) {
        alert("Không thể xóa danh mục đang có món ăn sử dụng.");
        return;
    }

    const categories = getCategories();
    const category = categories.find(item => item.id === id);

    if (!category) return;

    if (!confirm(`Bạn có chắc muốn xóa danh mục "${category.ten}"?`)) {
        return;
    }

    const newCategories = categories.filter(
        item => item.id !== id
    );

    saveCategories(newCategories);

    renderCategories();

    alert("Đã xóa danh mục!");
}

// Khởi chạy
initializeCategories();
renderCategories();