document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // Tab Switching Logic
    // -------------------------------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Toggle buttons active state
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle contents active state
            tabContents.forEach(content => {
                if (content.id === `tab-${tabId}`) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });

    // -------------------------------------------------------------------------
    // Modal Interaction
    // -------------------------------------------------------------------------
    const btnJoinClass = document.getElementById('btnJoinClass');
    const joinModal = document.getElementById('joinModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const btnEnterRoom = document.getElementById('btnEnterRoom');
    const loaderSpinner = document.querySelector('.loader-spinner');
    const loaderText = document.querySelector('.loader-text');

    btnJoinClass.addEventListener('click', () => {
        joinModal.classList.add('active');
        simulateLoading();
    });

    modalCloseBtn.addEventListener('click', () => {
        joinModal.classList.remove('active');
        resetModalState();
    });

    // Close on overlay click
    joinModal.addEventListener('click', (e) => {
        if (e.target === joinModal) {
            joinModal.classList.remove('active');
            resetModalState();
        }
    });

    btnEnterRoom.addEventListener('click', () => {
        alert('Entering Live Classroom Node (Warburton Campus)... Enjoy your session!');
        joinModal.classList.remove('active');
        resetModalState();
    });

    function simulateLoading() {
        btnEnterRoom.style.display = 'none';
        loaderSpinner.style.display = 'block';
        loaderText.textContent = 'Securing encrypted streaming channel...';

        setTimeout(() => {
            loaderText.textContent = 'Connecting to Gujranwala regional server...';
        }, 1200);

        setTimeout(() => {
            loaderSpinner.style.display = 'none';
            loaderText.innerHTML = '<span style="color: var(--color-teal); font-weight:700;">✓ Connected Successfully</span>';
            btnEnterRoom.style.display = 'block';
        }, 2500);
    }

    function resetModalState() {
        btnEnterRoom.style.display = 'none';
        loaderSpinner.style.display = 'block';
        loaderText.textContent = 'Securing encrypted streaming channel...';
    }

    // -------------------------------------------------------------------------
    // Real-Time SVGs Chart & Analytics Interactivity
    // -------------------------------------------------------------------------
    const chartValue = document.getElementById('chartValue');
    const chartPathFill = document.querySelector('.chart-path-fill');
    const chartPathLine = document.querySelector('.chart-path-line');
    const chartCursor = document.querySelector('.chart-cursor');

    // Initial graph coordinates representing the active session data
    let points = [
        {x: 0, y: 80},
        {x: 25, y: 55},
        {x: 50, y: 68},
        {x: 75, y: 40},
        {x: 100, y: 35},
        {x: 125, y: 48},
        {x: 150, y: 42},
        {x: 175, y: 25},
        {x: 200, y: 20}
    ];

    function updateLiveChart() {
        // Shift points slightly on the Y axis to simulate live fluctuation
        points.forEach((pt, index) => {
            if (index > 0 && index < points.length - 1) {
                // Adjust intermediate coordinates slightly
                pt.y += (Math.random() - 0.5) * 8;
                // Clamp within reasonable SVG bounds
                pt.y = Math.max(15, Math.min(75, pt.y));
            }
        });

        // Let the last point (cursor point) float and sync with overall index text
        const engagementIndex = 92 + Math.random() * 6;
        chartValue.textContent = engagementIndex.toFixed(1) + '%';
        points[points.length - 1].y = 80 - (engagementIndex - 85) * 4;

        // Build the line path command
        let dLine = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length; i++) {
            // Use quadratic curves for smooth plotting
            const xc = (points[i].x + points[i - 1].x) / 2;
            const yc = (points[i].y + points[i - 1].y) / 2;
            dLine += ` Q ${points[i - 1].x} ${points[i - 1].y}, ${xc} ${yc}`;
        }
        // Connect to final point
        dLine += ` T ${points[points.length - 1].x} ${points[points.length - 1].y}`;

        // Build the fill path (must go down to base)
        const dFill = `${dLine} L 200 80 L 0 80 Z`;

        // Update svg elements
        chartPathLine.setAttribute('d', dLine);
        chartPathFill.setAttribute('d', dFill);

        // Position the cursor dot on the last point
        chartCursor.setAttribute('cx', points[points.length - 1].x);
        chartCursor.setAttribute('cy', points[points.length - 1].y);
    }

    // Interval to refresh chart coordinates
    setInterval(updateLiveChart, 2000);

    // -------------------------------------------------------------------------
    // Progress Ring Value Tick
    // -------------------------------------------------------------------------
    const progressRing = document.getElementById('progressRing');
    const progressText = document.getElementById('progressText');
    let progressVal = 78;

    function updateProgressRing() {
        // Slowly update or fluctuate progress
        if (Math.random() > 0.6) {
            progressVal += 1;
            if (progressVal > 100) progressVal = 78; // Reset back
            
            progressText.textContent = progressVal + '%';
            // Circumference of radial circle formula (r=15.9155 -> C=100)
            progressRing.setAttribute('stroke-dasharray', `${progressVal}, 100`);
        }
    }
    
    setInterval(updateProgressRing, 4000);

    // -------------------------------------------------------------------------
    // Live Discussion Scroller Simulation
    // -------------------------------------------------------------------------
    const chatScroller = document.getElementById('chatScroller');
    const mockStudentNames = [
        'Zainab Fatima', 'Hamza Khan', 'Omar Farooq', 
        'Raza Ali', 'Khadija Bibi', 'Dr. Sarah Mitchell'
    ];
    const mockChatTexts = [
        'Could we revisit gradient descent steps next?',
        'This virtual canvas is super helpful.',
        'Wow, look at that attendance rating!',
        'Is this lecture recorded for review?',
        'Yes Hamza, the transcript is available under history!',
        'Perfect, thank you so much.'
    ];

    function addMockChatMessage() {
        const randomIndex = Math.floor(Math.random() * mockStudentNames.length);
        const user = mockStudentNames[randomIndex];
        const text = mockChatTexts[randomIndex];

        const chatItem = document.createElement('div');
        chatItem.className = 'chat-message-item';
        chatItem.innerHTML = `
            <span class="chat-user" style="color: ${user === 'Dr. Sarah Mitchell' ? 'var(--color-coral)' : 'var(--color-teal)'}">${user}:</span>
            <span class="chat-text">${text}</span>
        `;
        
        chatScroller.appendChild(chatItem);
        // Scroll smoothly to bottom
        chatScroller.scrollTo({
            top: chatScroller.scrollHeight,
            behavior: 'smooth'
        });

        // Maintain size bounds
        if (chatScroller.children.length > 8) {
            chatScroller.removeChild(chatScroller.children[0]);
        }
    }

    // Intermittently inject chats
    setInterval(addMockChatMessage, 3500);

    // -------------------------------------------------------------------------
    // Fluctuating Analytics Metrics
    // -------------------------------------------------------------------------
    const valAttention = document.getElementById('valAttention');
    const valComprehension = document.getElementById('valComprehension');
    const valInteraction = document.getElementById('valInteraction');

    function fluctuateMetrics() {
        // Attention: +/- 2%
        let att = parseInt(valAttention.textContent);
        att += Math.floor((Math.random() - 0.5) * 4);
        att = Math.max(85, Math.min(100, att));
        valAttention.textContent = att + '%';

        // Comprehension: +/- 3%
        let comp = parseInt(valComprehension.textContent);
        comp += Math.floor((Math.random() - 0.5) * 6);
        comp = Math.max(80, Math.min(98, comp));
        valComprehension.textContent = comp + '%';

        // Interaction counter: increments randomly
        let inter = parseFloat(valInteraction.textContent.replace('k', '')) * 1000;
        inter += Math.floor(Math.random() * 20);
        valInteraction.textContent = (inter / 1000).toFixed(1) + 'k';
    }

    setInterval(fluctuateMetrics, 3000);
});
