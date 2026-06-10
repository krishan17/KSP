document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. HEADER SCROLL & MOBILE NAVIGATION
    // ==========================================
    const header = document.getElementById('main-header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            if (navMenu.style.display === 'flex') {
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = 'rgba(7, 8, 10, 0.98)';
                navMenu.style.padding = '2rem';
                navMenu.style.borderBottom = '1px solid var(--border-color)';
            }
        });
    }


    // ==========================================
    // 2. INDIAN NUMBER FORMATTER UTILITY
    // ==========================================
    function formatIndianCurrency(value) {
        const num = Math.round(value);
        if (num >= 10000000) { // 1 Crore
            return '₹' + (num / 10000000).toFixed(2) + ' Cr';
        } else if (num >= 100000) { // 1 Lakh
            return '₹' + (num / 100000).toFixed(2) + ' Lakh';
        } else {
            // Standard formatting
            return '₹' + num.toLocaleString('en-IN');
        }
    }


    // ==========================================
    // 3. SMART VALUATION & ROI CALCULATOR
    // ==========================================
    const regionSelect = document.getElementById('calc-region');
    const typeSelect = document.getElementById('calc-type');
    const inputArea = document.getElementById('input-area');
    const inputRate = document.getElementById('input-rate');
    const inputYield = document.getElementById('input-yield');
    const inputAppreciation = document.getElementById('input-appreciation');

    const valArea = document.getElementById('val-area');
    const valRate = document.getElementById('val-rate');
    const valYield = document.getElementById('val-yield');
    const valAppreciation = document.getElementById('val-appreciation');

    const resTotalValue = document.getElementById('res-total-value');
    const resRentalCashflow = document.getElementById('res-rental-cashflow');
    const resProjectedValue = document.getElementById('res-projected-value');
    const resCapitalGain = document.getElementById('res-capital-gain');
    const resRoiRating = document.getElementById('res-roi-rating');
    const resRoiDetails = document.getElementById('res-roi-details');

    // Handler when Region Changes
    regionSelect.addEventListener('change', () => {
        const selectedOption = regionSelect.options[regionSelect.selectedIndex];
        const baseRate = parseInt(selectedOption.getAttribute('data-base-rate'), 10);
        
        // Adjust price slider dynamically
        inputRate.value = baseRate;
        updateCalculator();
    });

    // Handler when Asset Type Changes
    typeSelect.addEventListener('change', () => {
        const selectedOption = typeSelect.options[typeSelect.selectedIndex];
        const defaultYield = parseFloat(selectedOption.getAttribute('data-yield'));
        const defaultAppreciation = parseFloat(selectedOption.getAttribute('data-appreciation'));
        
        inputYield.value = defaultYield;
        inputAppreciation.value = defaultAppreciation;
        updateCalculator();
    });

    // Sliders event listeners
    [inputArea, inputRate, inputYield, inputAppreciation].forEach(slider => {
        slider.addEventListener('input', updateCalculator);
    });

    function updateCalculator() {
        const area = parseFloat(inputArea.value);
        const rate = parseFloat(inputRate.value);
        const rentYield = parseFloat(inputYield.value);
        const appreciation = parseFloat(inputAppreciation.value);

        // Update Slider Labels
        valArea.textContent = `${area.toLocaleString()} SqFt`;
        valRate.textContent = `₹${rate.toLocaleString()} / SqFt`;
        valYield.textContent = `${rentYield.toFixed(1)}%`;
        valAppreciation.textContent = `${appreciation.toFixed(1)}%`;

        // Calculations
        const totalValue = area * rate;
        const annualRentalCashflow = totalValue * (rentYield / 100);
        
        // Compound interest: A = P(1 + r/100)^5
        const projectedValue = totalValue * Math.pow((1 + (appreciation / 100)), 5);
        const capitalGain = projectedValue - totalValue;

        // Render Results
        resTotalValue.textContent = formatIndianCurrency(totalValue);
        resRentalCashflow.textContent = formatIndianCurrency(annualRentalCashflow);
        resProjectedValue.textContent = formatIndianCurrency(projectedValue);
        resCapitalGain.textContent = formatIndianCurrency(capitalGain);

        // ROI Rating Score Algorithm
        const roiScore = (rentYield * 1.6) + appreciation;
        if (roiScore >= 16) {
            resRoiRating.textContent = 'STELLAR MULTIPLIER';
            resRoiRating.style.color = 'var(--hulu-green)';
            resRoiDetails.textContent = 'This asset represents elite positioning. The combined cashflow-to-growth correlation will significantly outperform index funds.';
        } else if (roiScore >= 11) {
            resRoiRating.textContent = 'HIGH YIELD STABLE';
            resRoiRating.style.color = '#72f190';
            resRoiDetails.textContent = 'Healthy balance sheet prospects. Provides solid protection against inflation with standard rental credit generation.';
        } else {
            resRoiRating.textContent = 'MODERATE PROTECT';
            resRoiRating.style.color = 'var(--text-secondary)';
            resRoiDetails.textContent = 'Conservation class asset. Best suited as generational collateral rather than active wealth multiplication.';
        }
    }

    // Initialize Calculator on load
    updateCalculator();


    // ==========================================
    // 4. TESTIMONIALS SLIDER
    // ==========================================
    const testimonials = [
        {
            text: "I had zero local representation in India when managing my property in Gurgaon. KSP NRI Desk took over our tenant transition, handled legal filings, and saved us nearly ₹8 Lakhs in middleman broker markups. Krapa Shanker Pandey runs a class-apart advisory model.",
            author: "Dr. Anirudh Sen",
            title: "Senior Research Lead, NHS London (NRI Partner)"
        },
        {
            text: "KSP analyzed our commercial expansion in Mumbai. Their audit revealed developer compliance issues on one property that would have locked up our cash for years. KSP's objective, zero-commission fee structure saved our portfolio.",
            author: "Rajesh Mehta",
            title: "Managing Director, Vista Global Logistics"
        },
        {
            text: "We used KSP to buy our family home in Bangalore. The transparency was refreshing. CEO Krapa Shanker Pandey's direct involvement ensured we got verified vendor pricing without a single rupee of agent markup.",
            author: "Priyanka Chawla",
            title: "VP of Product, FinTech Unified"
        }
    ];

    let currentTestimonial = 0;
    const testText = document.getElementById('testimonial-text');
    const testAuthor = document.getElementById('testimonial-author');
    const testTitle = document.getElementById('testimonial-title');
    const prevTestBtn = document.getElementById('prev-testimonial');
    const nextTestBtn = document.getElementById('next-testimonial');

    function renderTestimonial() {
        if (!testText || !testAuthor || !testTitle) return;
        
        testText.style.opacity = 0;
        setTimeout(() => {
            testText.textContent = `"${testimonials[currentTestimonial].text}"`;
            testAuthor.textContent = testimonials[currentTestimonial].author;
            testTitle.textContent = testimonials[currentTestimonial].title;
            testText.style.opacity = 1;
        }, 200);
    }

    if (prevTestBtn && nextTestBtn) {
        prevTestBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial === 0) ? testimonials.length - 1 : currentTestimonial - 1;
            renderTestimonial();
        });

        nextTestBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial === testimonials.length - 1) ? 0 : currentTestimonial + 1;
            renderTestimonial();
        });
    }


    // ==========================================
    // 5. PORTFOLIO METRICS FILTER
    // ==========================================
    const filterContainer = document.getElementById('portfolio-filters');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterContainer) {
        const filterBtns = filterContainer.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        item.style.display = 'flex';
                        item.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }


    // ==========================================
    // 6. MULTI-STEP CONSULTATION BOOKING FORM
    // ==========================================
    let currentStep = 1;
    const formProgress = document.getElementById('form-progress');
    const nextStepBtn = document.getElementById('next-step-btn');
    const prevStepBtn = document.getElementById('prev-step-btn');
    const formNavRow = document.getElementById('form-nav-row');
    const formSuccess = document.getElementById('form-success');
    const successDesc = document.getElementById('success-desc');
    const resetFormBtn = document.getElementById('reset-form-btn');
    const mainForm = document.getElementById('consultation-form');

    const indicators = document.querySelectorAll('.step-indicator-item');

    function updateFormSteps() {
        // Hide all steps
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
            step.style.display = 'none';
        });

        // Show current step
        const stepEl = document.getElementById(`form-step-${currentStep}`);
        if (stepEl) {
            stepEl.style.display = 'flex';
            stepEl.classList.add('active');
        }

        // Update indicators
        indicators.forEach((ind, idx) => {
            if (idx + 1 <= currentStep) {
                ind.classList.add('active');
            } else {
                ind.classList.remove('active');
            }
        });

        // Progress line percentage
        const pct = ((currentStep - 1) / 2) * 100;
        formProgress.style.width = `${pct === 0 ? 33.33 : pct}%`;

        // Configure Nav Buttons
        if (currentStep === 1) {
            prevStepBtn.style.visibility = 'hidden';
            nextStepBtn.textContent = 'Next Step →';
        } else {
            prevStepBtn.style.visibility = 'visible';
            if (currentStep === 3) {
                nextStepBtn.textContent = 'Confirm Sourcing Request ✓';
            } else {
                nextStepBtn.textContent = 'Next Step →';
            }
        }
    }

    if (nextStepBtn && prevStepBtn) {
        nextStepBtn.addEventListener('click', () => {
            if (currentStep < 3) {
                // Perform Simple Field Validation for Step 2
                if (currentStep === 2) {
                    const name = document.getElementById('client-name').value.trim();
                    const email = document.getElementById('client-email').value.trim();
                    const phone = document.getElementById('client-phone').value.trim();

                    if (!name || !email || !phone) {
                        alert('All credentials are required to verify security access.');
                        return;
                    }
                    if (!email.includes('@')) {
                        alert('Please enter a valid business/client email.');
                        return;
                    }
                }
                
                currentStep++;
                updateFormSteps();
            } else {
                // Final submission
                handleFormSubmit();
            }
        });

        prevStepBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateFormSteps();
            }
        });
    }

    function handleFormSubmit() {
        const name = document.getElementById('client-name').value.trim();
        const email = document.getElementById('client-email').value.trim();
        const phone = document.getElementById('client-phone').value.trim();
        const serviceType = document.querySelector('input[name="service_type"]:checked').value;
        const city = document.getElementById('form-city').value;
        const budget = document.getElementById('client-budget').value;
        const timeline = document.getElementById('client-timeline').value;
        const message = document.getElementById('client-msg').value.trim();

        // Create Lead Object
        const newLead = {
            id: Date.now(),
            name,
            email,
            phone,
            serviceType,
            city,
            budget,
            timeline,
            message: message || 'No specific notes shared.',
            date: new Date().toLocaleString()
        };

        // Save Lead to local session array
        const leads = JSON.parse(localStorage.getItem('ksp_leads') || '[]');
        leads.push(newLead);
        localStorage.setItem('ksp_leads', JSON.stringify(leads));

        // Update Admin drawer
        loadLeadsConsole();

        // Display Success Screen
        document.querySelectorAll('.form-step').forEach(step => {
            step.style.display = 'none';
        });
        formNavRow.style.display = 'none';
        
        successDesc.textContent = `Thank you, ${name}. Your consultation request for ${serviceType} in ${city} (Budget: ${budget}) has been logged directly with CEO Krapa Shanker Pandey's office.`;
        formSuccess.style.display = 'flex';
        formProgress.style.width = '100%';
    }

    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', () => {
            mainForm.reset();
            currentStep = 1;
            formSuccess.style.display = 'none';
            formNavRow.style.display = 'flex';
            updateFormSteps();
        });
    }


    // ==========================================
    // 7. SIMULATED ADMIN CONSOLE
    // ==========================================
    const adminToggle = document.getElementById('admin-toggle');
    const adminDrawer = document.getElementById('admin-drawer');
    const adminClose = document.getElementById('admin-close');
    const leadsList = document.getElementById('admin-leads-list');
    const noLeadsPlaceholder = document.getElementById('no-leads-placeholder');
    const totalLeadsBadge = document.getElementById('leads-count-badge');
    const totalLeadsStat = document.getElementById('stat-total-leads');
    const avgBudgetStat = document.getElementById('stat-avg-budget');
    const btnInjectLead = document.getElementById('btn-inject-lead');
    const btnClearLeads = document.getElementById('btn-clear-leads');

    if (adminToggle && adminClose) {
        adminToggle.addEventListener('click', () => {
            adminDrawer.classList.toggle('open');
        });

        adminClose.addEventListener('click', () => {
            adminDrawer.classList.remove('open');
        });
    }

    function loadLeadsConsole() {
        if (!leadsList) return;
        const leads = JSON.parse(localStorage.getItem('ksp_leads') || '[]');

        // Update metrics
        totalLeadsBadge.textContent = `${leads.length} Active`;
        totalLeadsStat.textContent = leads.length;

        // Calc Budget average
        if (leads.length > 0) {
            let totalCr = 0;
            leads.forEach(lead => {
                if (lead.budget.includes('1.5')) totalCr += 2.25; // mid point
                else if (lead.budget.includes('3 -')) totalCr += 4;
                else if (lead.budget.includes('5 -')) totalCr += 7.5;
                else totalCr += 12; // 10 Cr+
            });
            const avg = totalCr / leads.length;
            avgBudgetStat.textContent = `₹${avg.toFixed(1)} Cr`;
        } else {
            avgBudgetStat.textContent = '₹0 Cr';
        }

        // Render lists
        if (leads.length === 0) {
            noLeadsPlaceholder.style.display = 'flex';
            // Clear prior dynamic cards
            document.querySelectorAll('.lead-card').forEach(c => c.remove());
        } else {
            noLeadsPlaceholder.style.display = 'none';
            // Clear prior dynamic cards
            document.querySelectorAll('.lead-card').forEach(c => c.remove());

            // Build new lead cards (reverse order to show newest first)
            leads.slice().reverse().forEach(lead => {
                const leadCard = document.createElement('div');
                leadCard.className = 'lead-card';
                leadCard.innerHTML = `
                    <div class="lead-header">
                        <span class="lead-name">${lead.name}</span>
                        <span class="lead-date">${lead.date.split(',')[0]}</span>
                    </div>
                    <div class="lead-meta-row">
                        <span class="lead-meta-badge">Service: <span>${lead.serviceType}</span></span>
                        <span class="lead-meta-badge">City: <span>${lead.city.split(' ')[0]}</span></span>
                        <span class="lead-meta-badge">Budget: <span>${lead.budget}</span></span>
                    </div>
                    <div class="lead-msg">"${lead.message}"</div>
                    <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.5rem; display:flex; justify-content:space-between;">
                        <span>Email: ${lead.email}</span>
                        <span>Tel: ${lead.phone}</span>
                    </div>
                `;
                leadsList.appendChild(leadCard);
            });
        }
    }

    if (btnInjectLead) {
        btnInjectLead.addEventListener('click', () => {
            const demoNames = ["Dr. Anirudh Sen", "Rajesh Mehta", "Priyanka Chawla", "Vikram Malhotra", "Kunal Singhal"];
            const demoEmails = ["anirudh.sen@londonnhs.org", "mehta@vistaglobal.com", "priyanka@fintechunified.com", "v.malhotra@nycapitol.org", "kunal@singhalbuilds.com"];
            const demoPhones = ["+44 7911 123456", "+91 98110 55422", "+91 99100 88231", "+1 212 555 0199", "+91 95600 12345"];
            const demoServices = ["Buy Property", "Invest Capital", "NRI Desk", "Property Mgmt"];
            const demoCities = ["Gurgaon (DLF Cyber City)", "Mumbai (BKC Metropolitan)", "Bangalore (IT Hubs)", "Pune (Hinjewadi Tech)"];
            const demoBudgets = ["₹1.5 - ₹3 Cr", "₹3 - ₹5 Cr", "₹5 - ₹10 Cr", "₹10 Cr+"];
            const demoMsgs = [
                "Looking to secure a luxury 4BHK apartment in Gurgaon for family use. Preferred DLF Phase 5.",
                "Interested in commercial office pre-leased models in BKC with long lock-in yields.",
                "Need property management desk setup for our multi-family villa in Bangalore.",
                "Moving from New York next year. Require premium real estate sourcing for Delhi NCR."
            ];

            const idx = Math.floor(Math.random() * demoNames.length);
            const newLead = {
                id: Date.now(),
                name: demoNames[idx],
                email: demoEmails[idx],
                phone: demoPhones[idx],
                serviceType: demoServices[Math.floor(Math.random() * demoServices.length)],
                city: demoCities[Math.floor(Math.random() * demoCities.length)],
                budget: demoBudgets[Math.floor(Math.random() * demoBudgets.length)],
                timeline: "1-3 Months",
                message: demoMsgs[Math.floor(Math.random() * demoMsgs.length)],
                date: new Date().toLocaleString()
            };

            const leads = JSON.parse(localStorage.getItem('ksp_leads') || '[]');
            leads.push(newLead);
            localStorage.setItem('ksp_leads', JSON.stringify(leads));

            loadLeadsConsole();
        });
    }

    if (btnClearLeads) {
        btnClearLeads.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear the local session lead database?')) {
                localStorage.removeItem('ksp_leads');
                loadLeadsConsole();
            }
        });
    }

    // Load console initially
    loadLeadsConsole();


    // ==========================================
    // 8. NEWSLETTER SUBSCRIBE HANDLER
    // ==========================================
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterSuccess = document.getElementById('newsletter-success');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsletterForm.style.display = 'none';
            newsletterSuccess.style.display = 'block';
        });
    }

});
