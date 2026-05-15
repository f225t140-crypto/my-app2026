const STORAGE_KEY = 'subly_subscriptions';

const Storage = {
    /**
     * Get all subscriptions from localStorage
     * @returns {Array} Array of subscription objects
     */
    getAll() {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    /**
     * Save all subscriptions to localStorage
     * @param {Array} subscriptions 
     */
    saveAll(subscriptions) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
    },

    /**
     * Add a new subscription
     * @param {Object} subscription 
     */
    add(subscription) {
        const subscriptions = this.getAll();
        subscription.id = Date.now().toString(); // Simple ID generation
        subscriptions.push(subscription);
        this.saveAll(subscriptions);
        return subscription;
    },

    /**
     * Update an existing subscription
     * @param {Object} updatedSub 
     */
    update(updatedSub) {
        let subscriptions = this.getAll();
        subscriptions = subscriptions.map(sub => 
            sub.id === updatedSub.id ? updatedSub : sub
        );
        this.saveAll(subscriptions);
    },

    /**
     * Delete a subscription by ID
     * @param {string} id 
     */
    delete(id) {
        let subscriptions = this.getAll();
        subscriptions = subscriptions.filter(sub => sub.id !== id);
        this.saveAll(subscriptions);
    },

    /**
     * Get a single subscription by ID
     * @param {string} id 
     * @returns {Object|null}
     */
    getById(id) {
        const subscriptions = this.getAll();
        return subscriptions.find(sub => sub.id === id) || null;
    }
};
