/**
 * main.js — Tương tác nhẹ bằng Vanilla JS cho Studio Xăm Hình "Ngoạn"
 * 1. Điều khiển menu mobile (<= 768px)
 * 2. Lọc tác phẩm theo phong cách trên trang Portfolio
 * 3. Kiểm tra hợp lệ & phản hồi form đặt lịch tư vấn
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. Menu Mobile Toggle
     -------------------------------------------------------------------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("primary-nav");

  if (navToggle && siteNav) {
    const mobileMedia = window.matchMedia("(max-width: 768px)");

    const syncNavVisibility = () => {
      if (mobileMedia.matches) {
        const expanded = navToggle.getAttribute("aria-expanded") === "true";
        siteNav.hidden = !expanded;
      } else {
        siteNav.hidden = false;
        navToggle.setAttribute("aria-expanded", "false");
      }
    };

    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      siteNav.hidden = isExpanded;
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMedia.matches && !siteNav.hidden) {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.hidden = true;
        navToggle.focus();
      }
    });

    mobileMedia.addEventListener("change", syncNavVisibility);
    syncNavVisibility();
  }

  /* --------------------------------------------------------------------------
     2. Lọc danh mục tác phẩm (Portfolio)
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const portfolioCards = document.querySelectorAll("[data-style]");
  const filterStatus = document.getElementById("filter-status");

  if (filterButtons.length > 0 && portfolioCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        portfolioCards.forEach((card) => {
          const match = selected === "all" || card.dataset.style === selected;
          card.hidden = !match;
          if (match) {
            visibleCount += 1;
          }
        });

        if (filterStatus) {
          filterStatus.textContent = `Đang hiển thị ${visibleCount} tác phẩm.`;
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Kiểm tra & xử lý Form đặt lịch tư vấn
     -------------------------------------------------------------------------- */
  const bookingForm = document.getElementById("booking-form");
  const formStatus = document.getElementById("form-status");

  if (bookingForm && formStatus) {
    const fields = Array.from(
      bookingForm.querySelectorAll("input[required], select[required], textarea[required]")
    );

    const getErrorMessage = (field) => {
      if (field.validity.valueMissing) {
        return "Vui lòng điền thông tin này.";
      }
      if (field.type === "tel" && field.validity.patternMismatch) {
        return "Số điện thoại nên gồm 9–11 chữ số (ví dụ: 0912345678).";
      }
      if (field.type === "email" && field.validity.typeMismatch) {
        return "Địa chỉ email chưa đúng định dạng.";
      }
      if (field.validity.tooShort) {
        return `Vui lòng nhập ít nhất ${field.minLength} ký tự.`;
      }
      return "Giá trị chưa hợp lệ, vui lòng kiểm tra lại.";
    };

    const validateField = (field) => {
      const errorEl = document.getElementById(`${field.id}-error`);
      if (!field.checkValidity()) {
        field.setAttribute("aria-invalid", "true");
        if (errorEl) {
          errorEl.textContent = getErrorMessage(field);
        }
        return false;
      }

      field.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
      }
      return true;
    };

    fields.forEach((field) => {
      let touched = false;

      field.addEventListener("blur", () => {
        touched = true;
        validateField(field);
      });

      field.addEventListener("input", () => {
        if (touched || field.hasAttribute("aria-invalid")) {
          validateField(field);
        }
      });
    });

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      fields.forEach((field) => {
        const ok = validateField(field);
        if (!ok && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        formStatus.className = "form-status is-visible form-status--error";
        formStatus.textContent = "Vui lòng kiểm tra lại các trường được đánh dấu lỗi trước khi gửi.";
        firstInvalid.focus();
        return;
      }

      const customerName = document.getElementById("full-name")?.value.trim() || "bạn";
      formStatus.className = "form-status is-visible form-status--success";
      formStatus.textContent = `Đã ghi nhận yêu cầu tư vấn của ${customerName}. Studio Ngoạn sẽ liên hệ xác nhận lịch hẹn trong 24 giờ (bản demo tĩnh, chưa gửi dữ liệu lên máy chủ).`;

      bookingForm.reset();
      fields.forEach((field) => {
        field.removeAttribute("aria-invalid");
        const errorEl = document.getElementById(`${field.id}-error`);
        if (errorEl) {
          errorEl.textContent = "";
        }
      });
    });
  }
})();
