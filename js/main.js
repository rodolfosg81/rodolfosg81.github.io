document.addEventListener("DOMContentLoaded", function () {
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  navToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
    });
  });

  var overlay = document.getElementById("modalOverlay");
  var modalClose = document.getElementById("modalClose");
  var modalTitle = document.getElementById("modalTitle");
  var modalLead = document.getElementById("modalLead");
  var formWrap = document.getElementById("modalFormWrap");
  var successWrap = document.getElementById("formSuccess");
  var form = document.getElementById("accessForm");
  var successClose = document.getElementById("formSuccessClose");

  function openModal(trigger) {
    var title = (trigger && trigger.getAttribute("data-modal-title")) || "Solicitar acesso";
    var lead = (trigger && trigger.getAttribute("data-modal-lead")) ||
      "Preencha os dados abaixo e o time da Nifrep entra em contato para liberar o piloto.";
    modalTitle.textContent = title;
    modalLead.textContent = lead;
    formWrap.style.display = "block";
    successWrap.classList.remove("show");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(el);
    });
  });

  modalClose.addEventListener("click", closeModal);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    formWrap.style.display = "none";
    successWrap.classList.add("show");
    form.reset();
  });

  successClose.addEventListener("click", closeModal);
});
