// 1. 操作したい要素をすべて変数に入れる（捕まえる）

const form = document.getElementById('email-form');
const emailInput = document.getElementById('email');
const errorIcon = document.querySelector('.error-icon');
const errorMsg = document.querySelector('.error-msg');

// 2. 繰り返し使う「技」をアロー関数で作っておく（準備する）

// エラーを表示する
const showError = () => {
  errorIcon.style.display = 'block';
  errorMsg.style.display = 'block';
  emailInput.classList.add('error');
};

// エラーを隠す

const hideError = () => {
  errorIcon.style.display = 'none';
  errorMsg.style.display = 'none';
  emailInput.classList.remove('error');
};

// メールの形式をチェックする

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

// 3. どのタイミングで動かすか決める

// 送信ボタンが押された時
form.addEventListener('submit', (e) => {
  // ブラウザが勝手にページをリロードするのを防ぐ
  e.preventDefault();
  const emailValue = emailInput.value;

  // もし形式が正しければ
  if(validateEmail(emailValue)) {
    hideError();
    alert('Thank you for subscribing');
    emailInput.value = '';
  } else {
    showError();
  }
});

emailInput.addEventListener('input',() => {
  hideError();
});
