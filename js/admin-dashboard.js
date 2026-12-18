
// ========================================
// THỐNG KÊ TRANG TỔNG QUAN ADMIN
// ========================================

// Lấy dữ liệu món ăn
function getDashboardDishes() {
    try {
        return JSON.parse(localStorage.getItem("adminDishes")) || [];
    } catch {
        return [];
    }
}

// Lấy dữ liệu địa phương
function getDashboardLocations() {
    try {
        return JSON.parse(localStorage.getItem("adminLocations")) || [];
    } catch {
        return [];
    }
}

// Lấy dữ liệu danh mục
function getDashboardCategories() {
    try {
        return JSON.parse(localStorage.getItem("adminCategories")) || [];
    } catch {
        return [];
    }
}

// Cập nhật số liệu
function updateDashboardStats() {
    const dishes = getDashboardDishes();
    const locations = getDashboardLocations();
    const categories = getDashboardCategories();

    document.getElementById("totalDishes").textContent =
        dishes.length;

    document.getElementById("totalLocations").textContent =
        locations.length;

    document.getElementById("totalCategories").textContent =
        categories.length;
}

// Khởi chạy
updateDashboardStats();
