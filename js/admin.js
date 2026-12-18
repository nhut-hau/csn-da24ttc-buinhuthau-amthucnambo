
// ===================================
// ĐĂNG NHẬP QUẢN TRỊ ADMIN
// ===================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const loginMessage = document.getElementById("loginMessage");

        // Tài khoản thử nghiệm
        const adminUsername = "admin";
        const adminPassword = "123456";

        if (
            username === adminUsername &&
            password === adminPassword
        ) {
            // Lưu trạng thái đăng nhập thử nghiệm
            sessionStorage.setItem("adminLoggedIn", "true");

            // Chuyển đến trang quản trị
            window.location.href = "index.html";
        } else {
            loginMessage.textContent =
                "Tên đăng nhập hoặc mật khẩu không chính xác!";
        }
    });
}
// ===================================
// KIỂM TRA ĐĂNG NHẬP ADMIN
// ===================================

const currentPage = window.location.pathname;

if (
    currentPage.endsWith("/admin/index.html") ||
    currentPage.endsWith("/admin/mon-an.html") ||
    currentPage.endsWith("/admin/dia-phuong.html") ||
    currentPage.endsWith("/admin/danh-muc.html") ||
    currentPage.endsWith("/admin/them-mon.html")
) {
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "dang-nhap.html";
    }
}

// ===================================
// ĐĂNG XUẤT
// ===================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function (event) {
        event.preventDefault();

        sessionStorage.removeItem("adminLoggedIn");

        window.location.href = "dang-nhap.html";
    });
}

