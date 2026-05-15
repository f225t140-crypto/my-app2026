const App = {
    init() {
        this.refreshUI();
        this.bindEvents();
    },

    /**
     * Refresh all UI components based on stored data
     */
    refreshUI() {
        const subscriptions = Storage.getAll();
        UI.renderList(subscriptions);
        UI.updateTotals(subscriptions);
        UI.updateChart(subscriptions);
    },

    /**
     * Bind event listeners to DOM elements
     */
    bindEvents() {
        // Add Button
        document.getElementById('add-sub-btn').addEventListener('click', () => {
            document.getElementById('modal-title').innerText = 'Add Subscription';
            document.getElementById('sub-id').value = '';
            UI.toggleModal(true);
        });

        // Close Modal
        document.querySelector('.close-btn').addEventListener('click', () => UI.toggleModal(false));
        window.addEventListener('click', (e) => {
            if (e.target === UI.modal) UI.toggleModal(false);
        });

        // Form Submission
        UI.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const subData = {
                id: document.getElementById('sub-id').value,
                name: document.getElementById('name').value,
                amount: document.getElementById('amount').value,
                cycle: document.getElementById('cycle').value,
                category: document.getElementById('category').value,
                date: document.getElementById('date').value
            };

            if (subData.id) {
                Storage.update(subData);
            } else {
                Storage.add(subData);
            }

            UI.toggleModal(false);
            this.refreshUI();
        });

        // Grid Actions (Edit/Delete)
        UI.list.addEventListener('click', (e) => {
            const editBtn = e.target.closest('.edit-btn');
            const deleteBtn = e.target.closest('.delete-btn');

            if (editBtn) {
                const id = editBtn.dataset.id;
                const sub = Storage.getById(id);
                if (sub) UI.fillForm(sub);
            }

            if (deleteBtn) {
                const id = deleteBtn.dataset.id;
                if (confirm('Are you sure you want to delete this subscription?')) {
                    Storage.delete(id);
                    this.refreshUI();
                }
            }
        });
    }
};

// Start the app
document.addEventListener('DOMContentLoaded', () => App.init());
