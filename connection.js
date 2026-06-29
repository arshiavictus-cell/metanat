<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="theme-color" content="#0088cc">
  <title>ثبت‌نام | سهامداران متانت</title>
  <link rel="stylesheet" href="/css/style.css">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%230088cc'/%3E%3Cpath d='M30 35 L70 35 L70 50 L40 50 L40 65 L70 65' stroke='white' stroke-width='6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
</head>
<body>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-logo">
        <div class="auth-logo-icon">✨</div>
        <h1>ساخت حساب جدید</h1>
        <p>به جمع سهامداران متانت بپیوندید</p>
      </div>

      <div id="errorMsg" class="error-msg"></div>
      <div id="successMsg" class="success-msg"></div>

      <form id="registerForm" class="auth-form">
        <div class="form-group">
          <label for="display_name">نام نمایشی</label>
          <input type="text" id="display_name" class="form-input" placeholder="نامی که دیگران شما را با آن می‌شناسند" required maxlength="50">
        </div>

        <div class="form-group">
          <label for="username">نام کاربری</label>
          <input type="text" id="username" class="form-input" placeholder="مثال: ahmad_123 (فقط حروف انگلیسی و اعداد)" required pattern="[a-zA-Z0-9_]{3,}" minlength="3" maxlength="30">
          <small style="color: var(--text-muted); font-size: 12px; margin-top: 4px;">حداقل ۳ کاراکتر - فقط حروف انگلیسی، اعداد و خط تیره</small>
        </div>

        <div class="form-group">
          <label for="phone">شماره تلفن</label>
          <input type="tel" id="phone" class="form-input" placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹" required maxlength="11">
        </div>

        <div class="form-group">
          <label for="password">رمز عبور</label>
          <input type="password" id="password" class="form-input" placeholder="حداقل ۶ کاراکتر" required minlength="6" autocomplete="new-password">
        </div>

        <button type="submit" id="submitBtn" class="btn btn-primary btn-block">
          <span id="btnText">ثبت‌نام</span>
        </button>

        <p style="font-size: 12px; color: var(--text-muted); text-align: center; margin-top: 8px;">
          با ثبت‌نام، شما با <a href="#">قوانین</a> و <a href="#">حریم خصوصی</a> موافقت می‌کنید.
        </p>
      </form>

      <div class="auth-footer">
        حساب کاربری دارید؟ <a href="/login">وارد شوید</a>
        <br><br>
        <a href="/">بازگشت به خانه</a>
      </div>
    </div>
  </div>

  <script>
    const form = document.getElementById('registerForm');
    const errorMsg = document.getElementById('errorMsg');
    const successMsg = document.getElementById('successMsg');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const phoneInput = document.getElementById('phone');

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

      const display_name = document.getElementById('display_name').value.trim();
      const username = document.getElementById('username').value.trim();
      const phone = persianToEnglish(document.getElementById('phone').value.trim());
      const password = document.getElementById('password').value;

      if (!/^[a-zA-Z0-9_]{3,}$/.test(username)) {
        errorMsg.textContent = 'نام کاربری باید حداقل ۳ کاراکتر و فقط شامل حروف انگلیسی، اعداد و خط تیره باشد.';
        errorMsg.classList.add('show');
        return;
      }
      if (!/^09\d{9}$/.test(phone)) {
        errorMsg.textContent = 'شماره تلفن باید با ۰۹ شروع شده و ۱۱ رقم باشد.';
        errorMsg.classList.add('show');
        return;
      }
      if (password.length < 6) {
        errorMsg.textContent = 'رمز عبور باید حداقل ۶ کاراکتر باشد.';
        errorMsg.classList.add('show');
        return;
      }

      submitBtn.disabled = true;
      btnText.innerHTML = '<span class="loader"></span>';

      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ display_name, username, phone, password })
        });
        const data = await res.json();

        if (res.ok && data.success) {
          localStorage.setItem('matanat_token', data.token);
          localStorage.setItem('matanat_user', JSON.stringify(data.user));
          successMsg.textContent = data.message || 'حساب شما با موفقیت ایجاد شد. در حال انتقال...';
          successMsg.classList.add('show');
          setTimeout(() => window.location.href = '/chat', 600);
        } else {
          errorMsg.textContent = data.error || 'خطا در ثبت‌نام. لطفاً دوباره تلاش کنید.';
          errorMsg.classList.add('show');
        }
      } catch (err) {
        errorMsg.textContent = 'خطا در اتصال به سرور. لطفاً اتصال اینترنت خود را بررسی کنید.';
        errorMsg.classList.add('show');
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = 'ثبت‌نام';
      }
    });
  </script>
</body>
</html>
