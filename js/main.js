// main.js
$(document).ready(function() {
    // Modal show/hide
    $('#openRegister').click(function() {
        $('#registerModal').modal('show');
    });
    $('#openLogin').click(function() {
        $('#loginModal').modal('show');
    });

    // Simple validation for register
        $('#registerForm').submit(function(e) {
            e.preventDefault();
            let name = $('#regName').val().trim();
            let email = $('#regEmail').val().trim();
            let pass = $('#regPass').val();
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            let errors = [];
            if(name.length < 3) {
                errors.push('الاسم يجب أن يكون 3 أحرف على الأقل');
            }
            if(!emailPattern.test(email)) {
                errors.push('يرجى إدخال بريد إلكتروني صحيح');
            }
            if(pass.length < 6) {
                errors.push('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            }
            if(errors.length > 0) {
                showToast(errors.join(' | '));
            } else {
                showToast('تم إنشاء الحساب بنجاح!');
                $('#registerModal').modal('hide');
            }
        });

    // Simple validation for login
        $('#loginForm').submit(function(e) {
            e.preventDefault();
            let email = $('#loginEmail').val().trim();
            let pass = $('#loginPass').val();
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            let errors = [];
            if(!emailPattern.test(email)) {
                errors.push('يرجى إدخال بريد إلكتروني صحيح');
            }
            if(pass.length < 6) {
                errors.push('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            }
            if(errors.length > 0) {
                showToast(errors.join(' | '));
            } else {
                showToast('تم تسجيل الدخول بنجاح!');
                $('#loginModal').modal('hide');
            }
        });

    // Toast function
    function showToast(msg) {
        $('#toastMsg').text(msg);
        $('#mainToast').toast('show');
    }
});
