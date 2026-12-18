// ========================================
// LẤY MÃ MÓN ĂN TỪ ĐƯỜNG DẪN
// ========================================

const params = new URLSearchParams(window.location.search);
const foodId = params.get("mon");

// ========================================
// LẤY DỮ LIỆU MÓN ĂN
// ========================================

function getFoodDetail(id) {

    if (!id) {
        return null;
    }

    // Kiểm tra dữ liệu quản trị
    const savedDishes = localStorage.getItem("adminDishes");

    if (savedDishes !== null) {
        try {
            const dishes = JSON.parse(savedDishes);

            if (Array.isArray(dishes)) {

                // Tìm món trong dữ liệu quản trị
                const adminFood = dishes.find(
                    dish => dish.id === id
                );

                if (!adminFood) {
                    return null;
                }

                // Chuyển dữ liệu quản trị về cấu trúc trang chi tiết
                return {
                    name: adminFood.ten || "",
                    location: adminFood.diaPhuong || "",
                    image: adminFood.anh || "",
                    description: adminFood.moTa || "",
                    ingredients: Array.isArray(adminFood.nguyenLieu)
                        ? adminFood.nguyenLieu
                        : [],
                    instructions: Array.isArray(adminFood.cachLam)
                        ? adminFood.cachLam
                        : []
                };
            }

        } catch (error) {
            console.error("Không thể đọc dữ liệu món ăn:", error);
        }
    }

    // Nếu chưa có dữ liệu quản trị thì lấy từ foodData
    return foodData[id] || null;
}

// Lấy món ăn cần hiển thị
const food = getFoodDetail(foodId);

// ========================================
// HIỂN THỊ THÔNG TIN MÓN ĂN
// ========================================

const foodName = document.getElementById("foodName");
const foodLocation = document.getElementById("foodLocation");
const foodDescription = document.getElementById("foodDescription");
const foodImage = document.getElementById("foodImage");
const foodIngredients = document.getElementById("foodIngredients");
const foodInstructions = document.getElementById("foodInstructions");

if (foodName) {

    if (food) {

        document.title = food.name + " - Hương Vị Nam Bộ";

        // Tên món ăn
        foodName.textContent = food.name;

        // Địa phương
        if (foodLocation) {
            foodLocation.textContent =
                "Địa phương: " + food.location;
        }

        // Giới thiệu
        if (foodDescription) {
            foodDescription.textContent =
                food.description;
        }

        // Hình ảnh
        if (foodImage) {

            if (food.image) {
                foodImage.src =
                    "../assets/images/mon-an/" +
                    encodeURIComponent(food.image);

                foodImage.alt = food.name;
                foodImage.style.display = "block";
            } else {
                foodImage.style.display = "none";
            }
        }

        // Nguyên liệu
        if (foodIngredients) {

            foodIngredients.innerHTML = "";

            if (food.ingredients.length > 0) {

                food.ingredients.forEach(item => {

                    const li = document.createElement("li");
                    li.textContent = item;

                    foodIngredients.appendChild(li);
                });

            } else {

                const li = document.createElement("li");
                li.textContent = "Chưa có thông tin nguyên liệu.";

                foodIngredients.appendChild(li);
            }
        }

        // Cách chế biến
        if (foodInstructions) {

            foodInstructions.innerHTML = "";

            if (food.instructions.length > 0) {

                food.instructions.forEach((step, index) => {

                    const p = document.createElement("p");

                    p.textContent =
                        (index + 1) + ". " + step;

                    foodInstructions.appendChild(p);
                });

            } else {

                foodInstructions.textContent =
                    "Chưa có thông tin cách chế biến.";
            }
        }

    } else {

        // ========================================
        // TRƯỜNG HỢP KHÔNG TÌM THẤY MÓN ĂN
        // ========================================

        document.title =
            "Không tìm thấy món ăn - Hương Vị Nam Bộ";

        foodName.textContent =
            "Không tìm thấy món ăn";

        if (foodLocation) {
            foodLocation.textContent = "";
        }

        if (foodDescription) {
            foodDescription.textContent =
                "Thông tin món ăn hiện chưa được cập nhật hoặc món ăn đã bị xóa.";
        }

        if (foodImage) {
            foodImage.style.display = "none";
        }

        if (foodIngredients) {
            foodIngredients.innerHTML = "";

            const li = document.createElement("li");
            li.textContent = "Chưa có dữ liệu.";

            foodIngredients.appendChild(li);
        }

        if (foodInstructions) {
            foodInstructions.textContent =
                "Chưa có dữ liệu.";
        }
    }
}
