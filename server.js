<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="theme-color" content="#0088cc">
  <title>ورود | سهامداران متانت</title>
  <link rel="stylesheet" href="/css/style.css">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%230088cc'/%3E%3Cpath d='M30 35 L70 35 L70 50 L40 50 L40 65 L70 65' stroke='white' stroke-width='6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
</head>
<body>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-logo">
        <div class="auth-logo-icon">🔐</div>
        <h1>ورود به حساب</h1>
        <p>به سهامداران متانت خوش آمدید</p>
      </div>

      <div id="errorMsg" class="error-msg"></div>
      <div id="successMsg" class="success-msg"></div>

      <form id="loginForm" class="auth-form">
        <div class="form-group">
          <label for="phone">شماره تلفن</label>
          <input type="tel" id="phone" class="form-input" placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹" required maxlength="11" autocomplete="tel">
        </div>

        <div class="form-group">
          <label for="password">رمز عبور</label>
          <input type="password" id="password" class="form-input" placeholder="رمز عبور خود را وارد کنید" required minlength="6" autocomplete="current-password">
        </div>

        <button type="submit" id="submitBtn" class="btn btn-primary btn-block">
          <span id="btnText">ورود</span>
        </button>
      </form>

      <div class="auth-footer">
        حساب کاربری ندارید؟ <a href="/register">ثبت‌نام کنید</a>
        <br><br>
        <a href="/">بازگشت به خانه</a>
      </div>
    </div>
  </div>

  <script>
    const form = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMsg');
    const successMsg = document.getElementById('successMsg');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const phoneInput = document.getElementById('phone');

    // تبدیل اعداد فارسی به انگلیسی
    function persianToEnglish(str) {
      const persian = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
      const english = ['0','1','2','3','4','5','6','7','8','9'];
      for (let i = 0; i < 10; i++) {
        str = str.replace(new RegExp(persian[i], 'g'), english[i]);
      }
      return str;
    }

    phoneInput.addEventListener('input', (e) => {
      e.target.value = persianToEnglish(e.target.value);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorMsg.classList.remove('show');
      successMsg.classList.remove('show');

      const phone = persianToEnglish(document.getElementById('phone').value.trim());
      const password = document.getElementById('password').value;

      if (!/^09\d{9}$/.test(phone)) {
        errorMsg.textContent = 'شماره تلفن باید با ۰۹ شروع شده و ۱۱ رقم باشد.';
        errorMsg.classList.add('show');
        return;
      }

      submitBtn.disabled = true;
      btnText.innerHTML = '<span class="loader"></span>';

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone, password })
        });
        const data = await res.json();

        if (res.ok && data.success) {
          localStorage.setItem('matanat_token', data.token);
          localStorage.setItem('matanat_user', JSON.stringify(data.user));
          successMsg.textContent = data.message || 'با موفقیت وارد شدید. در حال انتقال...';
          successMsg.classList.add('show');
          setTimeout(() => window.location.href = '/chat', 600);
        } else {
          errorMsg.textContent = data.error || 'خطا در ورود. لطفاً دوباره تلاش کنید.';
          errorMsg.classList.add('show');
        }
      } catch (err) {
        errorMsg.textContent = 'خطا در اتصال به سرور. لطفاً اتصال اینترنت خود را بررسی کنید.';
        errorMsg.classList.add('show');
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = 'ورود';
      }
    });

    // اگر قبلاً وارد شده
    if (localStorage.getItem('matanat_token')) {
      window.location.href = '/chat';
    }
  </script>
</body>
</html>
