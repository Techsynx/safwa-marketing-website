const PROJECTS = [
  {
    id: 'phase-1',
    title: 'Etihad Town Phase 1',
    category: 'etihad',
    status: 'Delivered · Ready Possession',
    location: 'Main Raiwind Road, Lahore',
    image: '/assets/images/phase1.webp',
    plan: 'Immediate Possession',
    sizes: '3, 5, 10 Marla & 1 Kanal Residential | Commercial Plots',
    summary: '100% delivered, LDA-approved flagship community on Main Raiwind Road with underground utilities, 150-ft main boulevard, and immediate possession.'
  },
  {
    id: 'phase-2',
    title: 'Etihad Town Phase 2',
    category: 'etihad',
    status: 'Handed Over · Active Construction',
    location: 'Jia Bagga & Ring Road SL-3, Lahore',
    image: '/assets/images/phase2.webp',
    plan: 'Possession Available',
    sizes: '3, 5 & 10 Marla Residential Plots',
    summary: 'Rapidly developing residential sector near Ring Road SL-3 interchange with active house construction, parks, and wide carpeted roads.'
  },
  {
    id: 'phase-3',
    title: 'Etihad Town Phase 3',
    category: 'etihad',
    status: 'Installments · High Growth',
    location: 'Raiwind Road Corridor, Lahore',
    image: '/assets/images/phase3.webp',
    plan: '2.5-Year Payment Plan',
    sizes: '5, 10 Marla & 1 Kanal Residential | Commercial',
    summary: 'Prime residential and commercial investment opportunity on the Raiwind Road corridor featuring flexible 2.5-year installment schedules.'
  },
  {
    id: 'phase-4',
    title: 'Etihad Town Phase 4',
    category: 'etihad',
    status: 'New Launch 2026',
    location: 'Etihad Town Masterplan, Lahore',
    image: '/assets/images/phase4.webp',
    plan: '3-Year Easy Installments',
    sizes: '5 & 10 Marla Residential Plots',
    summary: 'Direct developer allocation for 5 and 10 Marla residential plots on a 3-year easy installment plan with strong capital appreciation outlook.'
  },
  {
    id: 'the-opus',
    title: 'The OPUS Business Square',
    category: 'commercial',
    status: 'Commercial Flagship',
    location: 'Johar Town, Lahore',
    image: '/assets/images/the-opus.webp',
    plan: 'Flexible Commercial Plan',
    sizes: 'Grade-A Corporate Offices, Retail Showrooms & Rooftop Dining',
    summary: 'Landmark commercial tower by Clan & Opus Developers in Johar Town offering corporate suites, high-visibility retail, and rooftop dining.'
  },
  {
    id: 'residence-41',
    title: 'Residence 41 Pine Avenue',
    category: 'apartments',
    status: 'High-Yield Apartments',
    location: 'Pine Avenue, Lahore',
    image: '/assets/images/residence-41.webp',
    plan: '3.5-Year Payment Plan',
    sizes: 'Luxury Serviced Apartments & Retail Outlets',
    summary: 'Contemporary serviced apartments and retail outlets by Salman Developers on Pine Avenue with 3.5-year payment plans and strong rental yield.'
  },
  {
    id: 'townhouses',
    title: 'Luxury Townhouses Portfolio',
    category: 'townhouses',
    status: 'Turnkey Designer Homes',
    location: 'Etihad Town, Lahore',
    image: '/assets/images/townhouses.webp',
    plan: 'Turnkey & Installment Options',
    sizes: '2, 3 & 4-Bedroom Designer Townhouses & Clan Homes',
    summary: 'Architectural 2, 3, and 4-bedroom turnkey designer townhouses and Clan Homes crafted for modern family living in Etihad Town.'
  },
  {
    id: 'oasis',
    title: 'Oasis Lahore',
    category: 'etihad',
    status: 'Waterfront Community',
    location: 'Main Raiwind Road, Lahore',
    image: '/assets/images/oasis.webp',
    plan: '3-Year Installment Plan',
    sizes: '5, 10 Marla & 1 Kanal Residential Plots',
    summary: 'Resort-inspired waterfront residential community by Etihad Town featuring lush landscapes, water features, and gated security.'
  },
  {
    id: 'premier-enclave',
    title: 'Premier Enclave',
    category: 'etihad',
    status: 'Exclusive Park-Facing',
    location: 'Etihad Town, Lahore',
    image: '/assets/images/premier-enclave.webp',
    plan: 'Direct Allocation',
    sizes: '5 & 10 Marla Luxury Residential Plots',
    summary: 'Exclusive park-facing 5 and 10 Marla luxury residential enclave within Etihad Town offering serene views and immediate connectivity.'
  },
  {
    id: 'union-apartments',
    title: 'Union Luxury Apartments',
    category: 'apartments',
    status: 'Serviced Suites',
    location: 'Etihad Town Phase 1, Lahore',
    image: '/assets/images/luxury-apartments.webp',
    plan: '3-Year Installments',
    sizes: '1, 2 & 3-Bedroom Luxury Serviced Suites',
    summary: 'Modern 1, 2, and 3-bedroom luxury serviced suites located inside Etihad Town Phase 1 with 3-year flexible installments.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Modal logic
  const modal = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalLocation = document.getElementById('modalLocation');
  const modalSizes = document.getElementById('modalSizes');
  const modalSummary = document.getElementById('modalSummary');
  const modalPlan = document.getElementById('modalPlan');
  const closeModal = document.getElementById('closeModal');

  document.querySelectorAll('.project-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PROJECTS.find(item => item.id === btn.dataset.id);
      if (!p) return;
      modalImg.src = p.image;
      modalImg.alt = p.title;
      modalTitle.textContent = p.title;
      modalLocation.textContent = `${p.location} · ${p.status}`;
      modalSizes.textContent = p.sizes;
      modalSummary.textContent = p.summary;
      modalPlan.textContent = p.plan;
      modal.classList.add('open');
    });
  });

  closeModal?.addEventListener('click', () => modal.classList.remove('open'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  // ROI & Installment Calculator
  const priceInput = document.getElementById('calcPrice');
  const downInput = document.getElementById('calcDown');
  const yearsInput = document.getElementById('calcYears');

  const outDown = document.getElementById('outDown');
  const outMonthly = document.getElementById('outMonthly');
  const outQuarterly = document.getElementById('outQuarterly');
  const outRoi = document.getElementById('outRoi');

  function formatPKR(num) {
    if (num >= 10000000) return `PKR ${(num / 10000000).toFixed(2)} Cr`;
    if (num >= 100000) return `PKR ${(num / 100000).toFixed(2)} Lac`;
    return `PKR ${Math.round(num).toLocaleString()}`;
  }

  function updateCalc() {
    const price = parseFloat(priceInput?.value || 12500000);
    const downPct = parseFloat(downInput?.value || 20);
    const years = parseFloat(yearsInput?.value || 3);

    const downAmt = price * (downPct / 100);
    const remaining = price - downAmt;
    const months = years * 12;
    const quarters = years * 4;

    const monthly = remaining / months;
    const quarterly = remaining / quarters;
    const projectedValue = price * Math.pow(1.16, years);

    if (outDown) outDown.textContent = formatPKR(downAmt);
    if (outMonthly) outMonthly.textContent = formatPKR(monthly);
    if (outQuarterly) outQuarterly.textContent = formatPKR(quarterly);
    if (outRoi) outRoi.textContent = formatPKR(projectedValue);
  }

  [priceInput, downInput, yearsInput].forEach(el => {
    el?.addEventListener('input', updateCalc);
    el?.addEventListener('change', updateCalc);
  });
  updateCalc();

  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      item.classList.toggle('open');
    });
  });

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formStatus) {
      formStatus.textContent = 'Thank you! A Safwa Marketing senior advisor will contact you shortly.';
      formStatus.style.color = '#15803D';
    }
    contactForm.reset();
  });
});
