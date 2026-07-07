document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements - Form
  const billForm = document.getElementById('bill-form');
  const nameInput = document.getElementById('consumer-name');
  const numInput = document.getElementById('consumer-num');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const selectConnection = document.getElementById('connection-type');
  const unitsInput = document.getElementById('units');
  const checkGst = document.getElementById('include-gst');
  
  // DOM Elements - Buttons
  const btnReset = document.getElementById('btn-reset');
  const btnSubmit = document.getElementById('btn-submit');
  const btnClearResult = document.getElementById('btn-clear-result');
  const btnPrint = document.getElementById('btn-print');
  
  // DOM Elements - Visual States
  const loadingSpinner = document.getElementById('loading-spinner');
  const resultSection = document.getElementById('results');
  const printArea = document.getElementById('print-area');
  
  // DOM Elements - Invoice Outputs
  const receiptNo = document.getElementById('receipt-no');
  const receiptDate = document.getElementById('receipt-date');
  const valName = document.getElementById('val-name');
  const valNum = document.getElementById('val-num');
  const valType = document.getElementById('val-type');
  const valUnits = document.getElementById('val-units');
  const valTier1 = document.getElementById('val-tier1');
  const valTier2 = document.getElementById('val-tier2');
  const valTier3 = document.getElementById('val-tier3');
  const valFixed = document.getElementById('val-fixed');
  const valRebate = document.getElementById('val-rebate');
  const valGst = document.getElementById('val-gst');
  const valTotal = document.getElementById('val-total');
  const valDue = document.getElementById('val-due');
  const valBadgeContainer = document.getElementById('val-badge-container');
  
  // DOM Elements - Rows to show/hide
  const rowTier2 = document.getElementById('row-tier2');
  const rowTier3 = document.getElementById('row-tier3');
  const rowRebate = document.getElementById('row-rebate');
  const rowGst = document.getElementById('row-gst');

  // Error spans
  const nameError = document.getElementById('name-error');
  const numError = document.getElementById('num-error');
  const emailError = document.getElementById('email-error');
  const phoneError = document.getElementById('phone-error');
  const unitsError = document.getElementById('units-error');

  // ==========================================================================
  // REAL-TIME VALIDATION & FIELD LISTENERS
  // ==========================================================================
  
  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      nameInput.classList.add('invalid-input');
      nameError.style.display = 'block';
      return false;
    }
    nameInput.classList.remove('invalid-input');
    nameError.style.display = 'none';
    return true;
  }

  function validateNum() {
    const value = numInput.value.trim();
    // 10-digit alphanumeric validation
    const regex = /^[a-zA-Z0-9]{10}$/;
    if (!value || !regex.test(value)) {
      numInput.classList.add('invalid-input');
      numError.style.display = 'block';
      return false;
    }
    numInput.classList.remove('invalid-input');
    numError.style.display = 'none';
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (value === "") {
      emailInput.classList.remove('invalid-input');
      emailError.style.display = 'none';
      return true;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
      emailInput.classList.add('invalid-input');
      emailError.style.display = 'block';
      return false;
    }
    emailInput.classList.remove('invalid-input');
    emailError.style.display = 'none';
    return true;
  }

  function validatePhone() {
    const value = phoneInput.value.trim();
    if (value === "") {
      phoneInput.classList.remove('invalid-input');
      phoneError.style.display = 'none';
      return true;
    }
    // 10-digit number validation
    const regex = /^\d{10}$/;
    if (!regex.test(value)) {
      phoneInput.classList.add('invalid-input');
      phoneError.style.display = 'block';
      return false;
    }
    phoneInput.classList.remove('invalid-input');
    phoneError.style.display = 'none';
    return true;
  }

  function validateUnits() {
    const value = unitsInput.value.trim();
    if (value === "" || isNaN(value) || parseFloat(value) < 0) {
      unitsInput.classList.add('invalid-input');
      unitsError.style.display = 'block';
      return false;
    }
    unitsInput.classList.remove('invalid-input');
    unitsError.style.display = 'none';
    return true;
  }

  // Bind validation to inputs (Validate on blur to avoid premature warning while typing)
  nameInput.addEventListener('blur', validateName);
  numInput.addEventListener('blur', validateNum);
  emailInput.addEventListener('blur', validateEmail);
  phoneInput.addEventListener('blur', validatePhone);
  unitsInput.addEventListener('blur', validateUnits);

  // Clear errors on input typing
  nameInput.addEventListener('input', () => {
    nameInput.classList.remove('invalid-input');
    nameError.style.display = 'none';
  });
  numInput.addEventListener('input', () => {
    numInput.classList.remove('invalid-input');
    numError.style.display = 'none';
  });
  emailInput.addEventListener('input', () => {
    emailInput.classList.remove('invalid-input');
    emailError.style.display = 'none';
  });
  phoneInput.addEventListener('input', () => {
    phoneInput.classList.remove('invalid-input');
    phoneError.style.display = 'none';
  });
  unitsInput.addEventListener('input', () => {
    unitsInput.classList.remove('invalid-input');
    unitsError.style.display = 'none';
  });

  // ==========================================================================
  // CALCULATOR ENGINE LOGIC
  // ==========================================================================

  function calculateElectricityBill(units, type, includeGst) {
    // Base Rates
    const rateTier1 = 5;
    const rateTier2 = 7;
    const rateTier3 = 10;
    
    // Connection adjustments
    let multiplier = 1.0;
    let fixedCharge = 50.0;
    
    if (type === 'commercial') {
      multiplier = 1.25;
      fixedCharge = 150.0;
    }
    
    // Tiered calculation
    let costTier1 = 0;
    let costTier2 = 0;
    let costTier3 = 0;
    
    if (units <= 100) {
      costTier1 = units * rateTier1 * multiplier;
    } else if (units <= 300) {
      costTier1 = 100 * rateTier1 * multiplier;
      costTier2 = (units - 100) * rateTier2 * multiplier;
    } else {
      costTier1 = 100 * rateTier1 * multiplier;
      costTier2 = 200 * rateTier2 * multiplier;
      costTier3 = (units - 300) * rateTier3 * multiplier;
    }
    
    const preRebateSubtotal = costTier1 + costTier2 + costTier3 + fixedCharge;
    
    // Rebate Calculation (5% on bills above ₹5000 before taxes)
    let rebateAmount = 0.0;
    if (preRebateSubtotal > 5000) {
      rebateAmount = preRebateSubtotal * 0.05;
    }
    
    const postRebateTotal = preRebateSubtotal - rebateAmount;
    
    // GST Calculation
    let gstAmount = 0.0;
    if (includeGst) {
      gstAmount = postRebateTotal * 0.18;
    }
    
    const finalBillAmount = postRebateTotal + gstAmount;
    
    return {
      tier1: costTier1,
      tier2: costTier2,
      tier3: costTier3,
      fixedCharge: fixedCharge,
      subtotal: preRebateSubtotal,
      rebate: rebateAmount,
      gst: gstAmount,
      total: finalBillAmount,
      multiplier: multiplier,
      rateTier1: rateTier1 * multiplier,
      rateTier2: rateTier2 * multiplier,
      rateTier3: rateTier3 * multiplier
    };
  }

  // Helper: Format to Rupee currency style
  function formatRupee(amount) {
    return '₹' + amount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  // ==========================================================================
  // INVOICE RECEIPT RENDERER
  // ==========================================================================

  function generateInvoice(name, number, connection, unitsVal, billing) {
    // Generate static Invoice Metadata
    const randomNum = Math.floor(100000000 + Math.random() * 900000000);
    receiptNo.textContent = 'INV-' + randomNum;
    
    // Dates
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 15);
    
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    receiptDate.textContent = today.toLocaleDateString('en-IN', dateOptions);
    valDue.textContent = dueDate.toLocaleDateString('en-IN', dateOptions);
    
    // Customer Details
    valName.textContent = name;
    valNum.textContent = number;
    valType.textContent = connection;
    valUnits.textContent = unitsVal + ' kWh';
    
    // Tier breakdowns
    document.getElementById('label-tier1').textContent = `First 100 units @ ${formatRupee(billing.rateTier1)}/unit`;
    valTier1.textContent = formatRupee(billing.tier1);
    
    if (unitsVal > 100) {
      rowTier2.style.display = 'flex';
      const tier2Units = Math.min(unitsVal - 100, 200);
      document.getElementById('label-tier2').textContent = `Next ${tier2Units} units @ ${formatRupee(billing.rateTier2)}/unit`;
      valTier2.textContent = formatRupee(billing.tier2);
    } else {
      rowTier2.style.display = 'none';
    }
    
    if (unitsVal > 300) {
      rowTier3.style.display = 'flex';
      const tier3Units = unitsVal - 300;
      document.getElementById('label-tier3').textContent = `Remaining ${tier3Units} units @ ${formatRupee(billing.rateTier3)}/unit`;
      valTier3.textContent = formatRupee(billing.tier3);
    } else {
      rowTier3.style.display = 'none';
    }
    
    // Fixed Charges
    valFixed.textContent = formatRupee(billing.fixedCharge);
    
    // Rebates
    if (billing.rebate > 0) {
      rowRebate.style.display = 'flex';
      valRebate.textContent = '-' + formatRupee(billing.rebate);
    } else {
      rowRebate.style.display = 'none';
    }
    
    // GST
    if (billing.gst > 0) {
      rowGst.style.display = 'flex';
      valGst.textContent = formatRupee(billing.gst);
    } else {
      rowGst.style.display = 'none';
    }
    
    // Final Total
    valTotal.textContent = formatRupee(billing.total);
    
    // Status Badge Logic
    valBadgeContainer.innerHTML = '';
    const badge = document.createElement('span');
    badge.className = 'status-badge';
    
    if (billing.total < 1000) {
      badge.classList.add('status-low');
      badge.textContent = 'Low Bill';
    } else if (billing.total <= 3000) {
      badge.classList.add('status-medium');
      badge.textContent = 'Medium Bill';
    } else {
      badge.classList.add('status-high');
      badge.textContent = 'High Bill';
    }
    valBadgeContainer.appendChild(badge);
  }

  // ==========================================================================
  // FORM SUBMISSION EVENT
  // ==========================================================================

  billForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Trigger all validations
    const isNameValid = validateName();
    const isNumValid = validateNum();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isUnitsValid = validateUnits();
    
    if (isNameValid && isNumValid && isEmailValid && isPhoneValid && isUnitsValid) {
      const name = nameInput.value.trim();
      const num = numInput.value.trim();
      const connection = selectConnection.value;
      const unitsVal = parseFloat(unitsInput.value.trim());
      const includeGst = checkGst.checked;
      
      // Calculate
      const billing = calculateElectricityBill(unitsVal, connection, includeGst);
      
      // Render Invoice receipt card details
      generateInvoice(name, num, connection, unitsVal, billing);
      
      // Visual Spinner delay animation
      loadingSpinner.style.display = 'flex';
      
      setTimeout(() => {
        loadingSpinner.style.display = 'none';
        
        // Reveal result container
        resultSection.style.display = 'block';
        setTimeout(() => {
          resultSection.style.opacity = '1';
        }, 50);
        
        // Scroll to results cleanly
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 1000);
    } else {
      // Find first error element and scroll to it
      const firstError = document.querySelector('.invalid-input');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
    }
  });

  // Reset form inputs & clear errors
  function resetCalculator() {
    billForm.reset();
    
    // Clear input classes
    [nameInput, numInput, emailInput, phoneInput, unitsInput].forEach(input => {
      input.classList.remove('invalid-input');
    });
    
    // Hide error messages
    [nameError, numError, emailError, phoneError, unitsError].forEach(span => {
      span.style.display = 'none';
    });
    
    // Hide results card
    resultSection.style.opacity = '0';
    setTimeout(() => {
      resultSection.style.display = 'none';
    }, 300);
  }

  btnReset.addEventListener('click', resetCalculator);
  btnClearResult.addEventListener('click', () => {
    resetCalculator();
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
  });

  // Print Invoice Action
  btnPrint.addEventListener('click', () => {
    window.print();
  });

  // ==========================================================================
  // COLLAPSIBLE FAQ ACCORDIONS
  // ==========================================================================
  const faqButtons = document.querySelectorAll('.faq-question-btn');
  
  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const answer = btn.nextElementSibling;
      const isOpen = parent.classList.contains('active-faq');
      
      // Close other FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active-faq');
        item.querySelector('.faq-answer').style.maxHeight = null;
        item.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
      });
      
      // Toggle current FAQ
      if (!isOpen) {
        parent.classList.add('active-faq');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ==========================================================================
  // ANIMATED STATS COUNTERS (Intersection Observer)
  // ==========================================================================
  const statsContainer = document.getElementById('stats-container');
  const counters = document.querySelectorAll('.stat-counter');
  
  const countOptions = {
    root: null,
    threshold: 0.5
  };
  
  let animationTriggered = false;
  
  const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animationTriggered) {
        animationTriggered = true;
        
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'));
          const duration = 1500; // 1.5s animation time
          const startTime = performance.now();
          
          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease-out calculation
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(easedProgress * target);
            
            // Format display values
            if (target === 99) {
              counter.textContent = currentValue + '%';
            } else {
              counter.textContent = currentValue.toLocaleString('en-IN') + '+';
            }
            
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          }
          
          requestAnimationFrame(updateCounter);
        });
        
        observer.unobserve(entry.target);
      }
    });
  }, countOptions);
  
  if (statsContainer) {
    statObserver.observe(statsContainer);
  }

  // ==========================================================================
  // OWL CAROUSEL INITIALIZATION (using jQuery)
  // ==========================================================================
  if (typeof jQuery !== 'undefined') {
    // Hero Carousel (Background image with text)
    $('.hero-carousel').owlCarousel({
      loop: true,
      margin: 10,
      nav: false,
      dots: true,
      autoplay: true,
      autoplayTimeout: 4000,
      autoplayHoverPause: true,
      items: 1
    });

    // Tariff Carousel
    $('.tariff-carousel').owlCarousel({
      loop: true,
      margin: 20,
      nav: false,
      dots: true,
      autoplay: true,
      autoplayTimeout: 3000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1
        },
        768: {
          items: 2
        },
        992: {
          items: 3
        }
      }
    });
  }
});

