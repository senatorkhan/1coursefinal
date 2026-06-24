(function () {
  initSectionModals();
})();

function openSectionModal(section, modalType) {
  var modal = section.querySelector('[data-section-modal="' + modalType + '"]');
  if (!modal) return;

  section.classList.add('section--modal-open');
  // document.body.classList.add('body--modal-open');

  var overlay = modal.querySelector('.section-modal__overlay');
  if (overlay) {
    overlay.onclick = function () {
      closeSectionModal(section);
    };
  }
}

function closeSectionModal(section) {
  section.classList.remove('section--modal-open');
  // document.body.classList.remove('body--modal-open');

  setTimeout(function () {
    section.querySelectorAll('.section-modal__form').forEach(function (form) {
      form.classList.remove('form--hidden');
    });
    section.querySelectorAll('.form-success').forEach(function (success) {
      success.classList.remove('form-success--visible');
    });
    section.querySelectorAll('.form__input').forEach(function (input) {
      input.value = '';
      input.classList.remove('form__input--error');
    });
  }, 300);
}

function initSectionModals() {
  document.querySelectorAll('[data-open-modal]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var sectionId = this.dataset.openModal;
      var modalType = this.dataset.modalType || 'default';
      var section = document.getElementById(sectionId);
      if (section) {
        openSectionModal(section, modalType);
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var section = this.closest('.section, .hero');
      if (section) {
        closeSectionModal(section);
      }
    });
  });
}

function submitModalForm(section, formEl) {
  var inputs = formEl.querySelectorAll('.form__input[required]');
  var valid = true;

  inputs.forEach(function (input) {
    if (!input.value.trim()) {
      input.classList.add('form__input--error');
      if (valid) input.focus();
      valid = false;
      setTimeout(function () {
        input.classList.remove('form__input--error');
      }, 1500);
    }
  });

  if (!valid) return;

  formEl.classList.add('form--hidden');
  var success = section.querySelector('.form-success');
  if (success) {
    success.classList.add('form-success--visible');
  }
}

document.querySelectorAll('.section-modal__form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var section = form.closest('.section, .hero');
    if (section) {
      submitModalForm(section, form);
    }
  });
});
