/*
========================================================================
   EcoTrack JavaScript Logic & Calculations
   Carbon Footprint Assessment of a College Student Website
   Empowering student climate decisions with interactive analytics.
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // 1. Theme Toggle (Light/Dark Mode)
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  
  // Load saved theme or check default system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  } else if (systemPrefersDark) {
    htmlElement.setAttribute('data-theme', 'dark');
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Redraw charts to update text colors in dark/light mode
    updateChartColors();
  });

  // ==========================================
  // 2. Navigation Scroll & Active Link Tracking
  // ==========================================
  const header = document.querySelector('header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Mobile Menu Toggle
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-active');
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('mobile-active');
    });
  });

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Header styling on scroll
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Progress bar
    if (windowHeight > 0) {
      const scrolledPercentage = (scrollPos / windowHeight) * 100;
      scrollProgress.style.width = `${scrolledPercentage}%`;
    }

    // Back-to-top visibility
    if (scrollPos > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    // Track active navigation link (mapping sub-sections to consolidated nav items)
    let currentActive = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        const id = section.getAttribute('id');
        // Map sub-sections to parent links
        if (id === 'home') currentActive = 'home';
        else if (id === 'about' || id === 'problem') currentActive = 'about';
        else if (id === 'objectives') currentActive = 'objectives';
        else if (id === 'methodology' || id === 'execution' || id === 'categories' || id === 'tools' || id === 'techniques') currentActive = 'methodology';
        else if (id === 'calculator') currentActive = 'calculator';
        else if (id === 'partial-results' || id === 'results') currentActive = 'results';
        else if (id === 'prototype' || id === 'testing' || id === 'conclusion' || id === 'future' || id === 'visuals') currentActive = 'prototype';
        else if (id === 'team') currentActive = 'team';
      }
    });

    if (currentActive) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentActive}`) {
          link.classList.add('active');
        }
      });
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==========================================
  // 3. Scroll Reveal & Animations
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  const timelineItems = document.querySelectorAll('.timeline-item');
  const testProgressBars = document.querySelectorAll('.test-bar-fill');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger Stats counter if it's the about section
        if (entry.target.id === 'about') {
          animateCounters();
        }
        
        // Trigger testing progress bars if it's testing section
        if (entry.target.id === 'testing') {
          animateTestProgress();
        }
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // Timeline Scroll Trigger
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.25 });

  timelineItems.forEach(item => timelineObserver.observe(item));

  // Statistical Counter Animation
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    
    const countTarget = (id, target, step, duration, suffix = '') => {
      const element = document.getElementById(id);
      if (!element) return;
      
      let current = 0;
      const increment = target / (duration / step);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = target + suffix;
          clearInterval(timer);
        } else {
          element.textContent = (current.toFixed(target % 1 === 0 ? 0 : 1)) + suffix;
        }
      }, step);
    };

    countTarget('counter-co2', 4.5, 30, 1500);
    countTarget('counter-efficiency', 100, 30, 1500, '%');
    countTarget('counter-factors', 9, 50, 1500);
    countTarget('counter-standards', 4, 100, 1500);
  }

  // Testing Progress Fill
  let testFillsAnimated = false;
  function animateTestProgress() {
    if (testFillsAnimated) return;
    testFillsAnimated = true;
    
    testProgressBars.forEach(bar => {
      const pct = bar.getAttribute('data-pct');
      bar.style.width = `${pct}%`;
    });
  }

  // ==========================================
  // 4. Footprint Calculator Engine & Wizard
  // ==========================================

  // Onboarding Cache Elements
  const onboardingForm = document.getElementById('onboarding-form');
  const onboardingFormState = document.getElementById('onboarding-form-state');
  const onboardingWelcomeState = document.getElementById('onboarding-welcome-state');
  
  const welcomeUserName = document.getElementById('welcome-user-name');
  const welcomeAge = document.getElementById('welcome-age');
  const welcomeLifestyle = document.getElementById('welcome-lifestyle');
  const welcomeLocation = document.getElementById('welcome-location');
  const welcomeTransport = document.getElementById('welcome-transport');
  
  const btnContinue = document.getElementById('btn-continue-assessment');
  const btnEditDetails = document.getElementById('btn-edit-details');
  const greetingBar = document.getElementById('calc-greeting-bar');

  // Emission Factors Matrix (kg CO2 equivalent)
  const emissionFactors = {
    electricity: 0.82,    // per kWh (CEA Grid Factor)
    petrol: 2.31,         // per Litre (DEFRA factor)
    diesel: 2.68,         // per Litre (DEFRA factor)
    water: 0.0003,        // per Litre (DEFRA)
    chicken: 6.9,         // per kg (FAO)
    rice: 2.7,            // per kg (FAO)
    vegetables: 2.0,      // per kg (FAO)
    data: 0.02,           // per GB (Network data transmission)
    gym: 0.0083,          // per minute (~0.5 kg/hour equivalent)
    college: 0.20         // per hour (shared campus electricity allocation)
  };

  // Sync Input Elements (Range Sliders & Numbers)
  const inputConfigs = [
    { id: 'electricity', labelValId: 'val-electricity' },
    { id: 'petrol', labelValId: 'val-petrol' },
    { id: 'diesel', labelValId: 'val-diesel' },
    { id: 'distance', labelValId: 'val-distance' },
    { id: 'water', labelValId: 'val-water' },
    { id: 'chicken', labelValId: 'val-chicken' },
    { id: 'rice', labelValId: 'val-rice' },
    { id: 'veg', labelValId: 'val-veg' },
    { id: 'data', labelValId: 'val-data' },
    { id: 'gym', labelValId: 'val-gym' },
    { id: 'college', labelValId: 'val-college' }
  ];

  inputConfigs.forEach(config => {
    const range = document.getElementById(`input-${config.id}`);
    const num = document.getElementById(`num-${config.id}`);
    const labelVal = document.getElementById(config.labelValId);

    if (range && num) {
      // Sync Range -> Number
      range.addEventListener('input', () => {
        num.value = range.value;
        labelVal.textContent = range.value;
        calculateFootprint();
      });

      // Sync Number -> Range
      num.addEventListener('input', () => {
        // Enforce max and min bounds
        let val = parseFloat(num.value);
        if (isNaN(val)) val = 0;
        const min = parseFloat(range.min);
        const max = parseFloat(range.max);
        
        if (val < min) val = min;
        if (val > max) val = max;
        
        range.value = val;
        labelVal.textContent = val;
        calculateFootprint();
      });
    }
  });

  // Wizard state & progress tracking helper
  function updateProgressIndicator(step) {
    for (let i = 1; i <= 4; i++) {
      const stepNode = document.getElementById(`p-step-${i}`);
      if (!stepNode) continue;
      
      if (i < step) {
        stepNode.className = 'progress-step completed';
        const numNode = stepNode.querySelector('.step-num');
        if (numNode) numNode.innerHTML = `<i data-lucide="check" style="width: 1rem; height: 1rem;"></i>`;
      } else if (i === step) {
        stepNode.className = 'progress-step active';
        const numNode = stepNode.querySelector('.step-num');
        if (numNode) numNode.textContent = i;
      } else {
        stepNode.className = 'progress-step';
        const numNode = stepNode.querySelector('.step-num');
        if (numNode) numNode.textContent = i;
      }
    }
    
    // Update lines
    for (let i = 1; i <= 3; i++) {
      const lineNode = document.getElementById(`p-line-${i}`);
      if (!lineNode) continue;
      if (i < step) {
        lineNode.style.backgroundColor = 'var(--primary)';
      } else {
        lineNode.style.backgroundColor = 'var(--border-color)';
      }
    }

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  function showWizardStep(step) {
    const sheets = {
      2: document.getElementById('sheet-step-2'),
      3: document.getElementById('sheet-step-3'),
      4: document.getElementById('sheet-step-4')
    };
    
    Object.keys(sheets).forEach(key => {
      const sheet = sheets[key];
      if (!sheet) return;
      if (parseInt(key) === step) {
        sheet.style.display = 'block';
      } else {
        sheet.style.display = 'none';
      }
    });
    
    updateProgressIndicator(step);
    
    if (step === 2) {
      calculateFootprint();
    } else if (step === 3) {
      const values = getLogValues();
      const emissions = computeEmissions(values);
      const totalDaily = Object.values(emissions).reduce((acc, curr) => acc + curr, 0);
      const totalMonthly = totalDaily * 30;
      const totalYearly = totalDaily * 365;
      
      animateNumber('analysis-daily', 0, totalDaily, 800);
      animateNumber('analysis-monthly', 0, totalMonthly, 800);
      animateNumber('analysis-yearly', 0, totalYearly, 800);
      
      renderChart(emissions, totalYearly);
    } else if (step === 4) {
      const values = getLogValues();
      generateRecommendations(values);
    }
  }

  // Load cache
  function loadOnboardingCache() {
    const name = localStorage.getItem('onboarding_name');
    const age = localStorage.getItem('onboarding_age');
    const gender = localStorage.getItem('onboarding_gender');
    const type = localStorage.getItem('onboarding_type');
    const lifestyle = localStorage.getItem('onboarding_lifestyle');
    const country = localStorage.getItem('onboarding_country');
    const state = localStorage.getItem('onboarding_state');
    const city = localStorage.getItem('onboarding_city');
    const transport = localStorage.getItem('onboarding_transport');
    
    if (name && age) {
      document.getElementById('student-name').value = name;
      document.getElementById('student-age').value = age;
      document.getElementById('student-gender').value = gender;
      document.getElementById('student-type').value = type;
      document.getElementById('student-lifestyle').value = lifestyle;
      document.getElementById('student-country').value = country;
      document.getElementById('student-state').value = state;
      document.getElementById('student-city').value = city;
      document.getElementById('student-transport').value = transport;
      
      welcomeUserName.textContent = name;
      welcomeAge.textContent = `${age} Years`;
      welcomeLifestyle.textContent = lifestyle;
      welcomeLocation.textContent = `${city}, ${state}`;
      welcomeTransport.textContent = transport;
      
      onboardingFormState.style.display = 'none';
      onboardingWelcomeState.style.display = 'block';
      
      document.getElementById('greeting-user-name').textContent = name;
      document.getElementById('greeting-user-age').textContent = age;
      document.getElementById('greeting-user-lifestyle').textContent = lifestyle;
      document.getElementById('greeting-user-transport').textContent = transport;
      greetingBar.style.display = 'block';
      
      document.getElementById('analysis-user-name').textContent = name;
      
      updateProgressIndicator(1);
    } else {
      onboardingFormState.style.display = 'block';
      onboardingWelcomeState.style.display = 'none';
      greetingBar.style.display = 'none';
      updateProgressIndicator(1);
    }
  }

  // Hook Form submission
  if (onboardingForm) {
    onboardingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('student-name').value.trim();
      const age = parseInt(document.getElementById('student-age').value);
      const gender = document.getElementById('student-gender').value;
      const type = document.getElementById('student-type').value;
      const lifestyle = document.getElementById('student-lifestyle').value;
      const country = document.getElementById('student-country').value;
      const state = document.getElementById('student-state').value;
      const city = document.getElementById('student-city').value.trim();
      const transport = document.getElementById('student-transport').value;
      
      if (!name) {
        alert('Please enter your name.');
        return;
      }
      if (isNaN(age) || age < 10 || age > 100) {
        alert('Please enter a valid age between 10 and 100.');
        return;
      }
      
      localStorage.setItem('onboarding_name', name);
      localStorage.setItem('onboarding_age', age);
      localStorage.setItem('onboarding_gender', gender);
      localStorage.setItem('onboarding_type', type);
      localStorage.setItem('onboarding_lifestyle', lifestyle);
      localStorage.setItem('onboarding_country', country);
      localStorage.setItem('onboarding_state', state);
      localStorage.setItem('onboarding_city', city || 'Bengaluru');
      localStorage.setItem('onboarding_transport', transport);
      
      loadOnboardingCache();
      showWizardStep(2);
      
      const calculatorSection = document.getElementById('calculator');
      if (calculatorSection) {
        calculatorSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Onboarding Welcomes handlers
  if (btnContinue) {
    btnContinue.addEventListener('click', () => {
      showWizardStep(2);
      const calculatorSection = document.getElementById('calculator');
      if (calculatorSection) {
        calculatorSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (btnEditDetails) {
    btnEditDetails.addEventListener('click', () => {
      onboardingWelcomeState.style.display = 'none';
      onboardingFormState.style.display = 'block';
    });
  }

  // Wizard details helpers
  function getLogValues() {
    const transportMode = localStorage.getItem('onboarding_transport') || 'Bus';
    const modeFactors = {
      Walking: 0.0,
      Bicycle: 0.0,
      Bus: 0.08,
      Bike: 0.11,
      Car: 0.18,
      Metro: 0.04,
      Train: 0.05
    };
    
    return {
      electricity: parseFloat(document.getElementById('input-electricity').value) || 0,
      petrol: parseFloat(document.getElementById('input-petrol').value) || 0,
      diesel: parseFloat(document.getElementById('input-diesel').value) || 0,
      distance: parseFloat(document.getElementById('input-distance').value) || 0,
      chicken: parseFloat(document.getElementById('input-chicken').value) || 0,
      rice: parseFloat(document.getElementById('input-rice').value) || 0,
      vegetables: parseFloat(document.getElementById('input-veg').value) || 0,
      data: parseFloat(document.getElementById('input-data').value) || 0,
      gym: parseFloat(document.getElementById('input-gym').value) || 0,
      college: parseFloat(document.getElementById('input-college').value) || 0,
      transportMode: transportMode,
      transitModeFactor: modeFactors[transportMode] || 0.08
    };
  }

  function computeEmissions(values) {
    return {
      electricity: values.electricity * emissionFactors.electricity,
      petrol: values.petrol * emissionFactors.petrol,
      diesel: values.diesel * emissionFactors.diesel,
      commute: values.distance * values.transitModeFactor,
      water: (parseFloat(document.getElementById('input-water').value) || 0) * emissionFactors.water,
      chicken: values.chicken * emissionFactors.chicken,
      rice: values.rice * emissionFactors.rice,
      vegetables: values.vegetables * emissionFactors.vegetables,
      data: values.data * emissionFactors.data,
      gym: values.gym * emissionFactors.gym,
      college: values.college * emissionFactors.college
    };
  }

  // Calculate Footprint
  let chartInstance = null;
  let activeChartTab = 'pie'; // 'pie' or 'bar'

  function calculateFootprint() {
    const values = getLogValues();
    const emissions = computeEmissions(values);

    // Total Daily Emission
    const totalDaily = Object.values(emissions).reduce((acc, curr) => acc + curr, 0);
    const totalMonthly = totalDaily * 30;
    const totalYearly = totalDaily * 365;

    // Update Live panel
    document.getElementById('result-daily').textContent = totalDaily.toFixed(2);
    document.getElementById('result-monthly').textContent = totalMonthly.toFixed(1);
    document.getElementById('result-yearly').textContent = Math.round(totalYearly).toLocaleString();

    // Update Discussion section statistics (if they exist in the page)
    const resultsYearlyEq = document.getElementById('results-yearly-eq');
    if (resultsYearlyEq) {
      const treesNeeded = (totalYearly / 22).toFixed(0); 
      resultsYearlyEq.textContent = `~${Math.round(totalYearly).toLocaleString()} kg`;
      resultsYearlyEq.nextElementSibling.textContent = `Equals planting approximately ${treesNeeded} mature trees.`;
    }

    // Sort contributors to display dynamic order list
    const combinedEmissions = {
      electricity: emissions.electricity,
      transportation: emissions.petrol + emissions.diesel + emissions.commute,
      water: emissions.water,
      food: emissions.chicken + emissions.rice + emissions.vegetables,
      data: emissions.data,
      gym: emissions.gym,
      college: emissions.college
    };

    const sortedContributors = Object.entries(combinedEmissions)
      .map(([key, val]) => ({ name: key, value: val }))
      .sort((a, b) => b.value - a.value);

    // Update top contributor text inside results discussion and step 3
    const topName = sortedContributors[0].name;
    const prettyNames = {
      electricity: 'Electricity Usage',
      transportation: 'Transportation Commute',
      water: 'Water Consumption',
      food: 'Food Consumption',
      data: 'Mobile Data Usage',
      gym: 'Gym Activities',
      college: 'Campus Overhead'
    };
    const prettyName = prettyNames[topName] || topName;
    
    const resultsTopContr = document.getElementById('results-top-contributor');
    if (resultsTopContr) {
      resultsTopContr.textContent = prettyName;
    }
    
    // Update Step 3 Rating
    const carbonRatingBadge = document.getElementById('carbon-rating-badge');
    const carbonRatingDesc = document.getElementById('carbon-rating-desc');
    if (carbonRatingBadge && carbonRatingDesc) {
      if (totalDaily < 5) {
        carbonRatingBadge.className = 'rating-badge rating-low';
        carbonRatingBadge.textContent = '🌱 Low';
        carbonRatingDesc.textContent = 'Excellent! Your daily carbon emissions are well below average. Keep maintaining your eco-friendly habits.';
      } else if (totalDaily <= 15) {
        carbonRatingBadge.className = 'rating-badge rating-moderate';
        carbonRatingBadge.textContent = '🌿 Moderate';
        carbonRatingDesc.textContent = 'Your daily emissions are within the average range for urban college students. There is room to optimize your commute or home energy.';
      } else {
        carbonRatingBadge.className = 'rating-badge rating-high';
        carbonRatingBadge.textContent = '🌍 High';
        carbonRatingDesc.textContent = 'Your daily emissions are high. Switching to public transit, reducing energy use, and incorporating plant-based meals can make a big impact.';
      }
    }

    // Render activity breakdown list in dashboard
    renderBreakdownList(sortedContributors, totalDaily);
  }

  // Numeric animation function
  function animateNumber(elementId, start, end, duration = 300) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let startTime = null;
    const isYearly = elementId.includes('yearly');
    const isMonthly = elementId.includes('monthly');
    
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = start + progress * (end - start);
      
      if (isYearly) {
        element.textContent = Math.round(value).toLocaleString();
      } else if (isMonthly) {
        element.textContent = value.toFixed(1);
      } else {
        element.textContent = value.toFixed(2);
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }
    window.requestAnimationFrame(step);
  }

  // Render horizontal contribution progress bars
  function renderBreakdownList(sortedContribs, totalDaily) {
    const container = document.getElementById('progress-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    const prettyLabels = {
      electricity: 'Electricity',
      transportation: 'Transportation',
      water: 'Water Usage',
      food: 'Food',
      data: 'Mobile Data',
      gym: 'Gym Usage',
      college: 'Campus Share'
    };

    sortedContribs.slice(0, 5).forEach(item => {
      const percentage = totalDaily > 0 ? (item.value / totalDaily) * 100 : 0;
      
      const itemHTML = `
        <div class="contrib-progress-item" style="margin-bottom: 0.8rem;">
          <div class="contrib-info" style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 500; margin-bottom: 0.25rem;">
            <span>${prettyLabels[item.name] || item.name}</span>
            <span style="color: var(--text-secondary); font-weight: 600;">${item.value.toFixed(2)} kg (${percentage.toFixed(0)}%)</span>
          </div>
          <div class="contrib-bar-bg" style="height: 6px; background-color: var(--border-color); border-radius: 3px; overflow: hidden;">
            <div class="contrib-bar-fill" style="width: ${percentage}%; height: 100%; background-color: var(--primary); border-radius: 3px; transition: width 0.3s ease;"></div>
          </div>
        </div>
      `;
      container.insertAdjacentHTML('beforeend', itemHTML);
    });
  }

  // Render Charts (Pie or Benchmark bar chart)
  function renderChart(emissions, totalYearly) {
    const canvas = document.getElementById('dashboard-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f1f5f9' : '#0f172a';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

    if (chartInstance) {
      chartInstance.destroy();
    }

    if (activeChartTab === 'pie') {
      const dataValues = [
        emissions.electricity,
        emissions.petrol + emissions.diesel + emissions.commute,
        emissions.water,
        emissions.chicken + emissions.rice + emissions.vegetables,
        emissions.data,
        emissions.gym,
        emissions.college
      ];

      const labels = ['Electricity', 'Transportation', 'Water Usage', 'Food Consumption', 'Mobile Data', 'Gym Activities', 'Campus Overhead'];
      
      chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: labels,
          datasets: [{
            data: dataValues,
            backgroundColor: [
              '#10b981', // green
              '#3b82f6', // blue
              '#06b6d4', // cyan
              '#f59e0b', // amber
              '#8b5cf6', // purple
              '#ec4899', // pink
              '#64748b'  // slate
            ],
            borderWidth: isDark ? 2 : 1,
            borderColor: isDark ? '#121e19' : '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: window.innerWidth < 600 ? 'bottom' : 'right',
              labels: {
                color: textColor,
                font: { family: 'Inter', size: 11 }
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return ` ${context.label}: ${context.raw.toFixed(2)} kg CO₂`;
                }
              }
            }
          },
          cutout: '60%'
        }
      });
      
    } else {
      chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['My Footprint', 'India Avg', 'Global Avg', 'Target'],
          datasets: [{
            label: 'CO2 Footprint (kg / year)',
            data: [totalYearly, 1900, 4700, 1000],
            backgroundColor: [
              totalYearly > 5500 ? '#ef4444' : (totalYearly > 1800 ? '#f59e0b' : '#10b981'),
              '#94a3b8',
              '#64748b',
              '#06b6d4'
            ],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: textColor, font: { family: 'Inter' } }
            },
            y: {
              grid: { color: gridColor },
              ticks: { color: textColor, font: { family: 'Inter' } }
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return ` ${context.raw.toFixed(0)} kg CO₂ / year`;
                }
              }
            }
          }
        }
      });
    }
  }

  // Handle Chart Colors Redraw on Theme Switch
  function updateChartColors() {
    if (chartInstance) {
      const isDark = htmlElement.getAttribute('data-theme') === 'dark';
      const textColor = isDark ? '#f1f5f9' : '#0f172a';
      const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

      if (chartInstance.config.type === 'doughnut') {
        chartInstance.options.plugins.legend.labels.color = textColor;
        chartInstance.options.datasets[0].borderColor = isDark ? '#121e19' : '#ffffff';
      } else {
        chartInstance.options.scales.x.ticks.color = textColor;
        chartInstance.options.scales.y.ticks.color = textColor;
        chartInstance.options.scales.y.grid.color = gridColor;
      }
      chartInstance.update();
    }
  }

  // Chart Tab Buttons listeners
  const tabPie = document.getElementById('tab-pie');
  const tabBar = document.getElementById('tab-bar');

  if (tabPie && tabBar) {
    tabPie.addEventListener('click', () => {
      tabPie.classList.add('active');
      tabBar.classList.remove('active');
      activeChartTab = 'pie';
      const values = getLogValues();
      const emissions = computeEmissions(values);
      const totalDaily = Object.values(emissions).reduce((acc, curr) => acc + curr, 0);
      renderChart(emissions, totalDaily * 365);
    });

    tabBar.addEventListener('click', () => {
      tabBar.classList.add('active');
      tabPie.classList.remove('active');
      activeChartTab = 'bar';
      const values = getLogValues();
      const emissions = computeEmissions(values);
      const totalDaily = Object.values(emissions).reduce((acc, curr) => acc + curr, 0);
      renderChart(emissions, totalDaily * 365);
    });
  }

  // Sustainability Recommendations tips generator
  function generateRecommendations(values) {
    const tipsList = document.getElementById('personalized-tips-list');
    if (!tipsList) return;
    
    tipsList.innerHTML = '';
    const tips = [];
    
    // Commute Tip
    const commuteEmissions = (values.petrol * 2.31) + (values.diesel * 2.68) + (values.distance * values.transitModeFactor);
    if (commuteEmissions > 3) {
      tips.push({
        icon: 'bus',
        title: 'Optimize Commuting Habits',
        desc: `Your daily commute generates ${commuteEmissions.toFixed(1)} kg CO₂. Consider carpooling, using the campus shuttle, or switching to public transit (metro/bus) to reduce vehicle emissions.`
      });
    } else if (values.transportMode === 'Walking' || values.transportMode === 'Bicycle') {
      tips.push({
        icon: 'smile',
        title: 'Keep Up Active Commuting',
        desc: 'Wonderful job! Walking or cycling keeps your transport footprint at absolute zero. Keep maintaining this eco-friendly lifestyle.'
      });
    }
    
    // Electricity Tip
    const electricityEmissions = values.electricity * 0.82;
    if (values.electricity > 10) {
      tips.push({
        icon: 'zap',
        title: 'Improve Energy Efficiency',
        desc: `Your electricity consumption (${values.electricity} kWh/day) creates ${electricityEmissions.toFixed(1)} kg CO₂. Turn off idle devices, swap to LED lights, and adjust AC runtimes to save power.`
      });
    }
    
    // Food Tip
    const chickenEmissions = values.chicken * 6.9;
    if (values.chicken > 0.3) {
      tips.push({
        icon: 'salad',
        title: 'Adopt Plant-Forward Meals',
        desc: `Dietary chicken intake contributes ${chickenEmissions.toFixed(1)} kg CO₂. Try introducing meat-free days and increasing plant-based proteins (grains, veggies, lentils).`
      });
    }
    
    // Water Tip
    if (parseFloat(document.getElementById('input-water').value) > 200) {
      tips.push({
        icon: 'droplet',
        title: 'Practice Water Conservation',
        desc: 'Your water consumption exceeds 200 Litres/day. Reduce shower durations, check for plumbing leaks, and use aerators to save indirect treatment energy.'
      });
    }
    
    // Digital Tip
    const dataEmissions = values.data * 0.02;
    if (values.data > 8) {
      tips.push({
        icon: 'wifi',
        title: 'Reduce Digital Footprint',
        desc: `Your cellular network data causes ${dataEmissions.toFixed(2)} kg CO₂. Stream on local Wi-Fi, download media offline, and keep background applications closed.`
      });
    }
    
    // Gym Tip
    const gymEmissions = values.gym * 0.0083;
    if (values.gym > 45) {
      tips.push({
        icon: 'dumbbell',
        title: 'Incorporate Outdoor Training',
        desc: `Gym machinery contributes ${gymEmissions.toFixed(2)} kg CO₂. Consider taking runs or bodyweight sets outdoors in natural parks to conserve gym electrical facilities.`
      });
    }

    // Default General Tip
    tips.push({
      icon: 'sparkles',
      title: 'Support Campus Green Initiatives',
      desc: 'Participate in college environmental drives, support tree plantation efforts, and discuss green strategies with friends to scale up student impact.'
    });
    
    // Render HTML cards
    tips.forEach(tip => {
      const tipHTML = `
        <div class="recommendation-tip-card">
          <div class="tip-icon-box">
            <i data-lucide="${tip.icon}"></i>
          </div>
          <div class="tip-content-box">
            <h5>${tip.title}</h5>
            <p>${tip.desc}</p>
          </div>
        </div>
      `;
      tipsList.insertAdjacentHTML('beforeend', tipHTML);
    });
    
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  // Reset Logs Listener
  const btnResetLogs = document.getElementById('btn-reset-calc-logs');
  if (btnResetLogs) {
    btnResetLogs.addEventListener('click', () => {
      const defaults = {
        electricity: 5,
        petrol: 2,
        diesel: 0,
        distance: 10,
        chicken: 0.2,
        rice: 0.3,
        veg: 0.4,
        water: 150,
        data: 3,
        gym: 30,
        college: 6
      };
      
      Object.keys(defaults).forEach(key => {
        const range = document.getElementById(`input-${key}`);
        const num = document.getElementById(`num-${key}`);
        const val = document.getElementById(`val-${key}`);
        if (range && num && val) {
          range.value = defaults[key];
          num.value = defaults[key];
          val.textContent = defaults[key];
        }
      });
      calculateFootprint();
    });
  }

  // Wizard Step Buttons Hookups
  const btnSubmitLogs = document.getElementById('btn-submit-logs');
  if (btnSubmitLogs) {
    btnSubmitLogs.addEventListener('click', () => showWizardStep(3));
  }

  const btnBackToStep2 = document.getElementById('btn-back-to-step-2');
  if (btnBackToStep2) {
    btnBackToStep2.addEventListener('click', () => showWizardStep(2));
  }

  const btnGoToStep4 = document.getElementById('btn-go-to-step-4');
  if (btnGoToStep4) {
    btnGoToStep4.addEventListener('click', () => showWizardStep(4));
  }

  const btnBackToStep3 = document.getElementById('btn-back-to-step-3');
  if (btnBackToStep3) {
    btnBackToStep3.addEventListener('click', () => showWizardStep(3));
  }

  const btnRestart = document.getElementById('btn-restart-assessment');
  if (btnRestart) {
    btnRestart.addEventListener('click', () => {
      localStorage.removeItem('onboarding_name');
      localStorage.removeItem('onboarding_age');
      localStorage.removeItem('onboarding_gender');
      localStorage.removeItem('onboarding_type');
      localStorage.removeItem('onboarding_lifestyle');
      localStorage.removeItem('onboarding_country');
      localStorage.removeItem('onboarding_state');
      localStorage.removeItem('onboarding_city');
      localStorage.removeItem('onboarding_transport');
      
      if (onboardingForm) {
        onboardingForm.reset();
        document.getElementById('student-gender').value = 'Male';
        document.getElementById('student-type').value = 'College Student';
        document.getElementById('student-lifestyle').value = 'Day Scholar';
        document.getElementById('student-country').value = 'India';
        document.getElementById('student-state').value = 'Karnataka';
        document.getElementById('student-city').value = 'Bengaluru';
        document.getElementById('student-transport').value = 'Bus';
      }
      
      onboardingFormState.style.display = 'block';
      onboardingWelcomeState.style.display = 'none';
      greetingBar.style.display = 'none';
      
      showWizardStep(2);
      updateProgressIndicator(1);
      
      if (btnResetLogs) {
        btnResetLogs.click();
      }
      
      const homeSection = document.getElementById('home');
      if (homeSection) {
        homeSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Pre-load onboarding cache state on startup
  loadOnboardingCache();


  // ==========================================
  // 5. Prototype & Gallery Lightbox Modal
  // ==========================================
  const galleryCards = document.querySelectorAll('[data-modal]');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxClose = document.getElementById('lightbox-close-btn');
  const lightboxDetails = document.getElementById('lightbox-details');

  // Modal Content Database
  const modalContentDB = {
    'calculator-ui': {
      title: 'Calculator UI Design',
      desc: 'The user interface is built to represent an engineering control dashboard. Clean, high-contrast, rounded inputs using HSL-based green glows are optimized for accessibility, and it updates output counters instantly without page reloads.',
      canvasType: 'pie'
    },
    'dashboard-ui': {
      title: 'Results Dashboard Screen',
      desc: 'The dashboard compiles raw daily data into monthly and yearly projections, benchmarking student footprints directly against municipal and global targets. Visual alerts inform users when individual metrics exceed local standards.',
      canvasType: 'bar'
    },
    'charts-ui': {
      title: 'Interactive Graphing System',
      desc: 'Powered by dynamic HTML5 canvases, these charts map relative carbon emission percentages by activity. The doughnut configuration showcases proportional splits, while bar configurations highlight the delta relative to global benchmarks.',
      canvasType: 'doughnut'
    },
    'analysis-ui': {
      title: 'Carbon Assessment Analysis Screen',
      desc: 'This interface outlines historical performance grids, letting users trace daily emission trends across months. It analyzes which habits show carbon savings and offers customized lifestyle recommendations.',
      canvasType: 'line'
    },
    'system-architecture': {
      title: 'Software System Architecture',
      desc: 'A schematic showing the modular design of our application. User interactions with DOM elements trigger the validation engine, which reads coefficient parameters, runs math algorithms, and sends updates to the Chart.js instances and output panels.',
      diagramText: 'User Input (DOM Sliders) -> Validation Layer -> Calculation Engine (Coefficient Matrix) -> Dynamic State Manager -> DOM Render & Chart.js instances'
    },
    'methodology-flowchart': {
      title: 'Engineering Methodology Flowchart',
      desc: 'Our vertical methodology maps baseline student activity segments. Raw inputs are processed using standards derived from IPCC, FAO, DEFRA, and CEA databases to yield equivalent values of carbon dioxide, which are then compiled into overall averages.',
      diagramText: 'Start -> Activity Segmentation -> User Log Accumulation -> Emission Factor Multipliers -> Individual Aggregation -> Dynamic Display Outputs -> Optimization Recommendations -> End'
    },
    'benchmark-graph': {
      title: 'Emission Benchmark Graph',
      desc: 'A visual comparison of typical student emissions against national and international footprints. Highlights that urban students generate average emissions above national baselines, mainly due to transport fuel use and appliance electricity.',
      canvasType: 'benchmark'
    }
  };

  // Open Lightbox
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const modalId = card.getAttribute('data-modal');
      const content = modalContentDB[modalId];

      if (content) {
        let visualHTML = '';

        if (content.canvasType) {
          visualHTML = `
            <div class="modal-visual-placeholder">
              <canvas id="modal-chart" style="max-height: 280px;"></canvas>
            </div>
          `;
        } else if (content.diagramText) {
          visualHTML = `
            <div class="modal-visual-placeholder" style="flex-direction: column; padding: 2rem; font-family: monospace; text-align: left; background: var(--bg-secondary); border: 1px dashed var(--primary);">
              <div style="font-weight: 700; color: var(--primary); margin-bottom: 1rem;"><i data-lucide="binary" style="display:inline-block; vertical-align:middle; width: 18px; margin-right: 0.5rem;"></i> System Data Flow:</div>
              <div style="font-size: 0.9rem; line-height: 1.8; color: var(--text-primary);">${content.diagramText.replace(/ -> /g, '<br><span style="color: var(--primary); font-weight: bold;">&darr;</span> ')}</div>
            </div>
          `;
        }

        lightboxDetails.innerHTML = `
          <h3>${content.title}</h3>
          ${visualHTML}
          <p>${content.desc}</p>
        `;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
        
        // Initialize Lucide icons inside modal
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }

        // Draw modal preview chart if applicable
        if (content.canvasType) {
          setTimeout(() => drawModalChart(content.canvasType), 100);
        }
      }
    });
  });

  // Close Lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scrolling
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  // Draw temporary charts inside modal view
  function drawModalChart(type) {
    const canvas = document.getElementById('modal-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f1f5f9' : '#0f172a';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

    if (type === 'pie') {
      new Chart(ctx, {
        type: 'pie',
        data: {
          labels: ['Electricity', 'Petrol', 'Water', 'Nutrition', 'Mobile Data'],
          datasets: [{
            data: [35, 45, 2, 15, 3],
            backgroundColor: ['#10b981', '#3b82f6', '#06b6d4', '#f59e0b', '#8b5cf6']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Inter' } } }
          }
        }
      });
    } else if (type === 'bar') {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Daily Footprint (kg CO₂)',
            data: [12.4, 11.8, 14.2, 9.8, 12.0, 15.6, 8.5],
            backgroundColor: '#10b981',
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: { ticks: { color: textColor }, grid: { color: gridColor } }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    } else if (type === 'doughnut') {
      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Commute', 'Appliances', 'Internet', 'Gym Equipment'],
          datasets: [{
            data: [60, 25, 10, 5],
            backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#ec4899']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor } }
          }
        }
      });
    } else if (type === 'line') {
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [{
            label: 'Weekly Carbon Output (kg)',
            data: [82.5, 78.4, 71.2, 65.8],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            fill: true,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: { ticks: { color: textColor }, grid: { color: gridColor } }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    } else if (type === 'benchmark') {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Urban Student Avg', 'Rural Student Avg', 'National Target'],
          datasets: [{
            label: 'Emissions (kg / year)',
            data: [2500, 1100, 1000],
            backgroundColor: ['#ef4444', '#94a3b8', '#06b6d4'],
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: { ticks: { color: textColor }, grid: { color: gridColor } }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }
  }

});
