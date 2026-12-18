
// ========================================
// THÊM VÀ SỬA MÓN ĂN
// ========================================

const dishForm = document.getElementById("dishForm");

if (dishForm) {

    const dishName = document.getElementById("dishName");
    const dishLocation = document.getElementById("dishLocation");
    const dishCategory = document.getElementById("dishCategory");
    const dishImage = document.getElementById("dishImage");
    const dishDescription = document.getElementById("dishDescription");
    const dishIngredients = document.getElementById("dishIngredients");
    const dishSteps = document.getElementById("dishSteps");
    const formTitle = document.getElementById("formTitle");
    const message = document.getElementById("dishFormMessage");
    // Đồng bộ danh mục từ trang quản trị
    function loadCategoryOptions() {
        const savedCategories = localStorage.getItem("adminCategories");

        if (savedCategories === null) return;

        try {
            const categories = JSON.parse(savedCategories);

            dishCategory.innerHTML = `
                <option value="">-- Chọn danh mục --</option>
            `;

            categories.forEach(category => {
                const option = document.createElement("option");

                option.value = category.id;
                option.textContent = category.ten;

                dishCategory.appendChild(option);
            });

        } catch (error) {
            console.error("Không thể tải danh mục:", error);
        }
    }

    loadCategoryOptions();

    const params = new URLSearchParams(window.location.search);
    const editId = params.get("id");

    function getDishes() {
        return JSON.parse(localStorage.getItem("adminDishes")) || [];
    }

    function saveDishes(dishes) {
        localStorage.setItem("adminDishes", JSON.stringify(dishes));
    }

    // Nếu có ID thì tải dữ liệu cũ
    if (editId) {
        const dishes = getDishes();
        const dish = dishes.find(item => item.id === editId);

        if (dish) {
            formTitle.textContent = "Chỉnh sửa món ăn";

            dishName.value = dish.ten;
            dishLocation.value = dish.diaPhuong;
            dishCategory.value = dish.danhMuc || "mon-chinh";
            dishImage.value = dish.anh;
            dishDescription.value = dish.moTa;
            dishIngredients.value = dish.nguyenLieu.join("\n");
            dishSteps.value = dish.cachLam.join("\n");
        } else {
            message.textContent = "Không tìm thấy món ăn cần sửa.";
        }
    }

    // Lưu dữ liệu
    dishForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const dishes = getDishes();

        const dishData = {
            id: editId || Date.now().toString(),
            ten: dishName.value.trim(),
            diaPhuong: dishLocation.value.trim(),
            danhMuc: dishCategory.value,
            anh: dishImage.value.trim(),
            moTa: dishDescription.value.trim(),
            nguyenLieu: dishIngredients.value
                .split("\n").map(item => item.trim()).filter(Boolean),
            cachLam: dishSteps.value
                .split("\n").map(item => item.trim()).filter(Boolean)
        };

        if (editId) {
            const index = dishes.findIndex(item => item.id === editId);

            if (index === -1) {
                message.textContent = "Không tìm thấy món ăn cần cập nhật.";
                return;
            }

            dishes[index] = dishData;
        } else {
            dishes.push(dishData);
        }

        saveDishes(dishes);

        alert(editId ? "Cập nhật món ăn thành công!" : "Thêm món ăn thành công!");

        window.location.href = "mon-an.html";
    });
}
