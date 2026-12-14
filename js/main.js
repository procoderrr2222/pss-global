/**
 * PSS Global — Enterprise Interaction Engine
 * Apple-grade fluid interactions, mobile drawer, interactive tabs, form UX
 */

(function () {
  "use strict";

  // 1. Scroll-Aware Glassmorphic Header Elevation
  const header = document.querySelector(".site-header");
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Drawer Navigation with Scrim & Keyboard Trap
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  const scrim = document.querySelector(".drawer-scrim");

  function openDrawer() {
    if (!drawer || !toggleBtn) return;
    toggleBtn.classList.add("is-active");
    toggleBtn.setAttribute("aria-expanded", "true");
    drawer.classList.add("is-open");
    if (scrim) scrim.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawer || !toggleBtn) return;
    toggleBtn.classList.remove("is-active");
    toggleBtn.setAttribute("aria-expanded", "false");
    drawer.classList.remove("is-open");
    if (scrim) scrim.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const isOpen = drawer.classList.contains("is-open");
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (scrim) {
    scrim.addEventListener("click", closeDrawer);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  // Close drawer when link clicked
  if (drawer) {
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  // 3. Segmented Control / Interactive Tab Switching (Apple Style)
  const tabContainers = document.querySelectorAll("[data-tabs]");
  tabContainers.forEach(function (container) {
    const buttons = container.querySelectorAll(".segmented-btn");
    const targetGroup = container.getAttribute("data-tabs");
    const panels = document.querySelectorAll(`[data-tab-group="${targetGroup}"]`);

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const selectedTab = btn.getAttribute("data-tab-target");

        panels.forEach(function (panel) {
          const panelCategory = panel.getAttribute("data-tab-category");
          if (selectedTab === "all" || panelCategory === selectedTab) {
            panel.style.display = "";
            panel.style.opacity = "0";
            panel.style.transform = "translateY(8px)";
            requestAnimationFrame(() => {
              panel.style.transition = "opacity 200ms ease, transform 200ms cubic-bezier(0.16, 1, 0.3, 1)";
              panel.style.opacity = "1";
              panel.style.transform = "translateY(0)";
            });
          } else {
            panel.style.display = "none";
          }
        });
      });
    });
  });

  // 4. Automatic Dynamic Year
  const yearEls = document.querySelectorAll(".current-year");
  const currentYear = new Date().getFullYear();
  yearEls.forEach(function (el) {
    el.textContent = currentYear;
  });

  // 5. Integrated Client Enquiry & Applicant Resume Form Handler (Resend)
  const enquiryForm = document.getElementById("enquiry-form");
  if (enquiryForm) {
    const modeButtons = document.querySelectorAll("[data-enquiry-mode]");
    const enquiryTypeInput = document.getElementById("enquiry_type");
    const companyBlocks = enquiryForm.querySelectorAll('[data-mode-only="company"]');
    const applicantBlocks = enquiryForm.querySelectorAll('[data-mode-only="applicant"]');

    const formEyebrow = document.getElementById("form-eyebrow");
    const formHeading = document.getElementById("form-heading");
    const formSubtitle = document.getElementById("form-subtitle");
    const emailLabel = document.getElementById("email-label");
    const emailInput = document.getElementById("email");
    const messageLabel = document.getElementById("message-label");
    const messageInput = document.getElementById("message");
    const privacyNote = document.getElementById("form-privacy-note");
    const submitBtn = document.getElementById("submit-btn");
    const btnText = document.getElementById("btn-text");
    const btnSpinner = document.getElementById("btn-spinner");
    const statusBox = document.getElementById("form-status");

    const resumeInput = document.getElementById("resume");
    const resumeDropzone = document.getElementById("resume-dropzone");
    const resumeEmptyState = document.getElementById("resume-dropzone-empty");
    const resumeSelectedState = document.getElementById("resume-file-selected");
    const resumeFileNameEl = document.getElementById("resume-file-name");
    const resumeFileSizeEl = document.getElementById("resume-file-size");
    const resumeClearBtn = document.getElementById("resume-clear-btn");

    const MAX_RESUME_BYTES = 5 * 1024 * 1024;
    const ALLOWED_RESUME_EXTS = ["pdf", "doc", "docx"];

    function showStatus(isSuccess, html) {
      if (!statusBox) return;
      statusBox.className = isSuccess ? "status-success" : "status-error";
      statusBox.style.display = "block";
      statusBox.innerHTML = html;
    }

    function formatFileSize(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }

    function clearResumeSelection() {
      if (resumeInput) resumeInput.value = "";
      if (resumeSelectedState) resumeSelectedState.hidden = true;
      if (resumeEmptyState) resumeEmptyState.hidden = false;
    }

    function validateAndDisplayResume(file) {
      if (!file) {
        clearResumeSelection();
        return false;
      }
      const ext = file.name.split(".").pop().toLowerCase();
      if (!ALLOWED_RESUME_EXTS.includes(ext)) {
        clearResumeSelection();
        showStatus(false, "<strong>Unsupported File Type:</strong> Please upload your resume as a PDF, DOC, or DOCX file.");
        return false;
      }
      if (file.size > MAX_RESUME_BYTES) {
        clearResumeSelection();
        showStatus(false, "<strong>File Too Large:</strong> Please upload a resume smaller than 5 MB.");
        return false;
      }
      if (statusBox) statusBox.style.display = "none";
      if (resumeFileNameEl) resumeFileNameEl.textContent = file.name;
      if (resumeFileSizeEl) resumeFileSizeEl.textContent = formatFileSize(file.size);
      if (resumeEmptyState) resumeEmptyState.hidden = true;
      if (resumeSelectedState) resumeSelectedState.hidden = false;
      return true;
    }

    function setGroupEnabled(blocks, enabled) {
      blocks.forEach(function (block) {
        block.hidden = !enabled;
        block.querySelectorAll("input, select, textarea").forEach(function (field) {
          field.disabled = !enabled;
        });
      });
    }

    function setEnquiryMode(mode) {
      const isApplicant = mode === "applicant";
      if (enquiryTypeInput) enquiryTypeInput.value = isApplicant ? "applicant" : "company";

      modeButtons.forEach(function (btn) {
        const active = btn.getAttribute("data-enquiry-mode") === (isApplicant ? "applicant" : "company");
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      setGroupEnabled(companyBlocks, !isApplicant);
      setGroupEnabled(applicantBlocks, isApplicant);

      if (formEyebrow) formEyebrow.textContent = isApplicant ? "Candidate Application" : "Client Enquiry";
      if (formHeading) formHeading.textContent = isApplicant ? "Submit Your Resume" : "Submit Your Requirement";
      if (formSubtitle) {
        formSubtitle.textContent = isApplicant
          ? "Looking for opportunities with PSS Global or our client partners? Attach your resume below and it will be sent directly to our recruitment team."
          : "Please provide details about your organization and service requirements. Your enquiry is dispatched directly to our leadership team for immediate evaluation.";
      }
      if (emailLabel) {
        emailLabel.innerHTML = isApplicant
          ? 'Email Address <span style="color:#DC2626;">*</span>'
          : 'Work Email <span style="color:#DC2626;">*</span>';
      }
      if (emailInput) emailInput.placeholder = isApplicant ? "you@example.com" : "rajesh@example.com";

      if (messageLabel) {
        messageLabel.innerHTML = isApplicant
          ? 'Cover Note / Availability <span style="color:var(--text-muted); font-weight:500;">(Optional)</span>'
          : 'Requirement Details &amp; Operational Scope <span style="color:#DC2626;">*</span>';
      }
      if (messageInput) {
        messageInput.required = !isApplicant;
        messageInput.placeholder = isApplicant
          ? "Share your current location, notice period, preferred roles, or any brief note for our recruitment team..."
          : "Briefly describe your hiring numbers, skills required, project timelines, or payroll scope...";
      }
      if (btnText) btnText.textContent = isApplicant ? "Submit Application & Resume" : "Submit Client Enquiry";
      if (privacyNote) {
        privacyNote.innerHTML = isApplicant
          ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:4px;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Your resume is emailed directly to our recruitment team and handled confidentially.'
          : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-right:4px;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Inquiries are encrypted and routed directly to leadership. We respect client confidentiality.';
      }
      if (statusBox) statusBox.style.display = "none";
    }

    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setEnquiryMode(btn.getAttribute("data-enquiry-mode"));
      });
    });

    if (resumeInput) {
      resumeInput.addEventListener("change", function () {
        validateAndDisplayResume(resumeInput.files && resumeInput.files[0]);
      });
    }

    if (resumeClearBtn) {
      resumeClearBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        clearResumeSelection();
      });
    }

    if (resumeDropzone && resumeInput) {
      ["dragenter", "dragover"].forEach(function (evtName) {
        resumeDropzone.addEventListener(evtName, function (e) {
          e.preventDefault();
          resumeDropzone.classList.add("is-dragover");
        });
      });
      ["dragleave", "drop"].forEach(function (evtName) {
        resumeDropzone.addEventListener(evtName, function (e) {
          e.preventDefault();
          resumeDropzone.classList.remove("is-dragover");
        });
      });
      resumeDropzone.addEventListener("drop", function (e) {
        const files = e.dataTransfer && e.dataTransfer.files;
        if (files && files.length > 0) {
          try {
            const dt = new DataTransfer();
            dt.items.add(files[0]);
            resumeInput.files = dt.files;
          } catch (_) {}
          validateAndDisplayResume(files[0]);
        }
      });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const initialMode = (urlParams.get("type") === "applicant" || urlParams.get("mode") === "applicant" || window.location.hash === "#apply")
      ? "applicant"
      : "company";
    setEnquiryMode(initialMode);

    enquiryForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const mode = enquiryTypeInput ? enquiryTypeInput.value : "company";
      const isApplicant = mode === "applicant";
      const nameVal = document.getElementById("name").value.trim();
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const messageVal = messageInput ? messageInput.value.trim() : "";

      if (!nameVal || !emailVal) {
        showStatus(false, "<strong>Please fill in all required fields</strong> (Full Name and Email Address).");
        return;
      }

      if (!isApplicant) {
        const serviceVal = document.getElementById("service").value;
        if (!serviceVal || !messageVal) {
          showStatus(false, "<strong>Please fill in all required fields</strong> (Full Name, Work Email, Service Requirement, and Details).");
          return;
        }
      } else {
        const roleInput = document.getElementById("applicant_role");
        const roleVal = roleInput ? roleInput.value.trim() : "";
        const resumeFile = resumeInput && resumeInput.files && resumeInput.files[0];
        if (!roleVal) {
          showStatus(false, "<strong>Please specify your target role or key skills</strong> before submitting.");
          return;
        }
        if (!resumeFile) {
          showStatus(false, "<strong>Please attach your resume</strong> (PDF, DOC, or DOCX, max 5 MB).");
          return;
        }
        if (!validateAndDisplayResume(resumeFile)) {
          return;
        }
      }

      // Button Loading State
      if (submitBtn) submitBtn.disabled = true;
      if (btnSpinner) btnSpinner.style.display = "inline-block";
      if (btnText) btnText.textContent = isApplicant ? "Uploading Resume & Submitting..." : "Transmitting Enquiry...";
      if (statusBox) statusBox.style.display = "none";

      try {
        const formData = new FormData(enquiryForm);
        const response = await fetch("send-enquiry.php", {
          method: "POST",
          headers: {
            "Accept": "application/json"
          },
          body: formData
        });

        const result = await response.json();

        if (response.ok && result.success) {
          const activeMode = mode;
          enquiryForm.reset();
          clearResumeSelection();
          setEnquiryMode(activeMode);

          const successHeading = isApplicant ? "Application & Resume Submitted" : "Enquiry Dispatched Successfully";
          const defaultMsg = isApplicant
            ? "Thank you for applying. Your resume has been emailed directly to our recruitment team."
            : "Thank you. Your requirement has been routed directly to our leadership team. We will review your scope and get in touch promptly.";

          showStatus(true, `
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5" style="flex-shrink:0; margin-top:2px;"><polyline points="20 6 9 17 4 12"/></svg>
              <div>
                <strong style="color:#065f46; font-size:0.98rem; display:block; margin-bottom:4px;">${successHeading}</strong>
                <p style="margin:0; font-size:0.9rem; color:#047857; line-height:1.5;">${result.message || defaultMsg}</p>
              </div>
            </div>
          `);
          if (btnText) btnText.textContent = isApplicant ? "Application Submitted" : "Enquiry Submitted";
          setTimeout(() => {
            if (submitBtn) submitBtn.disabled = false;
            if (btnText) btnText.textContent = isApplicant ? "Submit Application & Resume" : "Submit Client Enquiry";
            if (btnSpinner) btnSpinner.style.display = "none";
          }, 4000);
        } else {
          throw new Error(result.error || "Failed to transmit submission. Please reach out via email directly.");
        }
      } catch (err) {
        showStatus(false, `<strong>Submission Error:</strong> ${err.message || "Unable to send submission. Please contact us directly at contact@pssglobal.co.in"}`);
        if (submitBtn) submitBtn.disabled = false;
        if (btnSpinner) btnSpinner.style.display = "none";
        if (btnText) btnText.textContent = isApplicant ? "Submit Application & Resume" : "Submit Client Enquiry";
      }
    });
  }

  // ==========================================================================
  // 6. MULTIMODAL FEEDBACK (Rule 13: Motion, Sound & Haptics on the SAME Frame)
  // ==========================================================================
  let audioCtx = null;
  function playTactileFeedback(type = "light") {
    // 1. Physical Haptics (Navigator Vibration API)
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      if (type === "medium") {
        navigator.vibrate(10);
      } else if (type === "success") {
        navigator.vibrate([8, 40, 12]);
      } else {
        navigator.vibrate(6);
      }
    }

    // 2. Subtle Web Audio API Synthetic Tactile Click (Zero external assets, 0 latency)
    try {
      if (!audioCtx) {
        const AudioClass = window.AudioContext || window.webkitAudioContext;
        if (AudioClass) audioCtx = new AudioClass();
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      if (audioCtx) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const now = audioCtx.currentTime;

        if (type === "snap" || type === "medium") {
          osc.frequency.setValueAtTime(650, now);
          osc.frequency.exponentialRampToValueAtTime(180, now + 0.02);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
          osc.start(now);
          osc.stop(now + 0.02);
        } else {
          osc.frequency.setValueAtTime(1400, now);
          osc.frequency.exponentialRampToValueAtTime(280, now + 0.012);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
          osc.start(now);
          osc.stop(now + 0.012);
        }
      }
    } catch (_) {}
  }

  // 01 Respond on press: scale .97 · 100ms. Feedback on touch-down, never on release.
  // 10 Gesture details: ~10px cancellation threshold
  document.querySelectorAll(".btn").forEach(function (btn) {
    let startX = 0, startY = 0;
    
    btn.addEventListener("pointerdown", function (e) {
      startX = e.clientX;
      startY = e.clientY;
      btn.classList.add("is-pressed");
      playTactileFeedback("light");
    }, { passive: true });

    btn.addEventListener("pointermove", function (e) {
      if (btn.classList.contains("is-pressed")) {
        // ~10px hysteresis threshold to cancel active highlight if finger drifts
        const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (dist > 10) {
          btn.classList.remove("is-pressed");
        }
      }
    }, { passive: true });

    btn.addEventListener("pointerup", function () {
      btn.classList.remove("is-pressed");
    }, { passive: true });

    btn.addEventListener("pointercancel", function () {
      btn.classList.remove("is-pressed");
    }, { passive: true });
  });

})();
