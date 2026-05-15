const UI = {
    modal: document.getElementById('sub-modal'),
    form: document.getElementById('sub-form'),
    list: document.getElementById('subscription-list'),
    monthlyTotal: document.getElementById('monthly-total'),
    annualTotal: document.getElementById('annual-total'),
    chart: null,

    /**
     * Render all subscriptions in the grid
     * @param {Array} subscriptions 
     */
    renderList(subscriptions) {
        this.list.innerHTML = '';
        
        if (subscriptions.length === 0) {
            this.list.innerHTML = '<div class="card" style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No subscriptions yet. Add one to get started!</div>';
            return;
        }

        subscriptions.forEach(sub => {
            const card = document.createElement('div');
            card.className = 'subscription-card card';
            card.innerHTML = `
                <div class="sub-header">
                    <span class="sub-name">${sub.name}</span>
                    <span class="sub-category">${sub.category}</span>
                </div>
                <div class="sub-price">¥${Number(sub.amount).toLocaleString()}</div>
                <div class="sub-cycle">${sub.cycle === 'monthly' ? 'per month' : 'per year'}</div>
                <div class="sub-footer">
                    <span class="next-date">Next: ${sub.date || 'N/A'}</span>
                    <div class="sub-actions">
                        <button class="edit-btn" data-id="${sub.id}"><i class="fas fa-edit"></i></button>
                        <button class="delete-btn" data-id="${sub.id}"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `;
            this.list.appendChild(card);
        });
    },

    /**
     * Update total amounts display
     * @param {Array} subscriptions 
     */
    updateTotals(subscriptions) {
        let monthly = 0;
        let annual = 0;

        subscriptions.forEach(sub => {
            const amount = Number(sub.amount);
            if (sub.cycle === 'monthly') {
                monthly += amount;
                annual += (amount * 12);
            } else {
                monthly += (amount / 12);
                annual += amount;
            }
        });

        this.monthlyTotal.innerText = `¥${Math.round(monthly).toLocaleString()}`;
        this.annualTotal.innerText = `¥${Math.round(annual).toLocaleString()}`;
    },

    /**
     * Update Chart.js visualization
     * @param {Array} subscriptions 
     */
    updateChart(subscriptions) {
        const categories = {};
        subscriptions.forEach(sub => {
            const amount = sub.cycle === 'monthly' ? Number(sub.amount) : Number(sub.amount) / 12;
            categories[sub.category] = (categories[sub.category] || 0) + amount;
        });

        const ctx = document.getElementById('category-chart').getContext('2d');
        const data = {
            labels: Object.keys(categories),
            datasets: [{
                data: Object.values(categories),
                backgroundColor: [
                    '#58a6ff', '#3fb950', '#f85149', '#d29922', '#8b949e'
                ],
                borderWidth: 0
            }]
        };

        if (this.chart) {
            this.chart.destroy();
        }

        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#8b949e' }
                    }
                },
                cutout: '70%'
            }
        });
    },

    /**
     * Show/Hide Modal
     * @param {boolean} show 
     */
    toggleModal(show) {
        this.modal.style.display = show ? 'block' : 'none';
        if (!show) this.form.reset();
    },

    /**
     * Fill form for editing
     * @param {Object} sub 
     */
    fillForm(sub) {
        document.getElementById('sub-id').value = sub.id;
        document.getElementById('name').value = sub.name;
        document.getElementById('amount').value = sub.amount;
        document.getElementById('cycle').value = sub.cycle;
        document.getElementById('category').value = sub.category;
        document.getElementById('date').value = sub.date;
        document.getElementById('modal-title').innerText = 'Edit Subscription';
        this.toggleModal(true);
    }
};
