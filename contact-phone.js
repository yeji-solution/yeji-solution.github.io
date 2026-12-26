// 한 번에 붙여넣거나 자동 완성해도 숫자를 잘라내지 않는다.
(() => {
  const phone = document.getElementById('f-phone');
  if (!phone) return;
  const hint = document.getElementById('phoneHint');
  const initialHint = hint?.textContent;
  function normalize() {
    const raw = phone.value.trim().replace(/[\s().-]/g, '');
    const domestic = raw.replace(/^\+82(0?10\d{8})$/, (_, digits) => '0' + digits.slice(-10));
    if (/^010\d{8}$/.test(domestic)) {
      phone.value = domestic.replace(/^(010)(\d{4})(\d{4})$/, '$1-$2-$3');
    }
  }
  function showError() {
    phone.setAttribute('aria-invalid', 'true');
    if (hint) hint.textContent = '010을 포함한 휴대폰 번호 11자리를 확인해 주세요. 예) 010-1234-5678';
  }
  phone.addEventListener('input', event => {
    if (event.isComposing) return;
    phone.removeAttribute('aria-invalid');
    if (hint) hint.textContent = initialHint;
    if (phone.selectionStart === phone.value.length) normalize();
  });
  phone.addEventListener('change', normalize);
  phone.addEventListener('blur', () => {
    normalize();
    if (phone.value && !phone.validity.valid) showError();
  });
  phone.addEventListener('invalid', showError);
  phone.form.addEventListener('submit', normalize, true);
})();
