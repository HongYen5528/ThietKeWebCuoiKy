
$(document).ready(function () {

    // CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG
    if (typeof updateCartCount === "function") {
        updateCartCount();
    }

    // HIỂN THỊ THÔNG BÁO
    function showMessage(form, message, success = true) {

        $(form).find(".form-message")
            .text(message)
            .css("color", success ? "#31845A" : "#C34E69");
    }

    // LIÊN HỆ VÀ GÓP Ý
    $("#contact-form, #feedback-form").on("submit", function (e) {

        e.preventDefault();

        showMessage(
            this,
            "💗 Cảm ơn bạn! Y & N đã ghi nhận thông tin."
        );

        this.reset();
    });

    // ĐĂNG KÝ
    $("#register-form").on("submit", function (e) {

        e.preventDefault();

        const name = $("#reg-name").val().trim();
        const email = $("#reg-email").val().trim();
        const password = $("#reg-password").val();

        if (password.length < 6) {

            showMessage(
                this,
                "Mật khẩu cần có ít nhất 6 ký tự.",
                false
            );

            return;
        }

        const user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem(
            "yandn-user",
            JSON.stringify(user)
        );

        showMessage(
            this,
            "🎉 Đăng ký thành công! Chào mừng bạn đến với Y & N."
        );

    });

    // ĐĂNG NHẬP
    $("#login-form").on("submit", function (e) {

        e.preventDefault();

        const email = $("#login-email").val().trim();
        const password = $("#login-password").val();

        const user = JSON.parse(
            localStorage.getItem("yandn-user") || "null"
        );

        if (
            user &&
            user.email === email &&
            user.password === password
        ) {

            localStorage.setItem(
                "yandn-session",
                user.email
            );

            showMessage(
                this,
                "💗 Đăng nhập thành công! Xin chào " + user.name + "!"
            );

        } else {

            showMessage(
                this,
                "Email hoặc mật khẩu không chính xác.",
                false
            );

        }

    });

    // ĐỔI MẬT KHẨU DEMO
    $("#change-form").on("submit", function (e) {

        e.preventDefault();

        const email = $("#change-email").val().trim();
        const password = $("#change-password").val();

        let user = JSON.parse(
            localStorage.getItem("yandn-user") || "null"
        );

        if (!user || user.email !== email) {

            showMessage(
                this,
                "Không tìm thấy tài khoản này.",
                false
            );

            return;
        }

        if (password.length < 6) {

            showMessage(
                this,
                "Mật khẩu cần có ít nhất 6 ký tự.",
                false
            );

            return;
        }

        user.password = password;

        localStorage.setItem(
            "yandn-user",
            JSON.stringify(user)
        );

        showMessage(
            this,
            "🎀 Đổi mật khẩu thành công!"
        );

    });

});
