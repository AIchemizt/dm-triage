/**
 * Main Application Controller for DM Triage
 * Coordinates all modules and handles user interactions
 */

const App = {
    // Application state
    allCandidates: [],
    filteredCandidates: [],

    /**
     * Initialize the application
     */
    init() {
        UI.init();
        this.bindEvents();
    },

    /**
     * Bind all event listeners
     */
    bindEvents() {
        // File upload events
        UI.elements.uploadZone.addEventListener('click', () => {
            UI.elements.fileInput.click();
        });

        UI.elements.uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            UI.elements.uploadZone.classList.add('dragover');
        });

        UI.elements.uploadZone.addEventListener('dragleave', () => {
            UI.elements.uploadZone.classList.remove('dragover');
        });

        UI.elements.uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            UI.elements.uploadZone.classList.remove('dragover');
            const file = e.dataTransfer.files[0];
            if (file) this.processFile(file);
        });

        UI.elements.fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) this.processFile(file);
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.applyFilters();
            });
        });

        // Search input
        UI.elements.searchInput.addEventListener('input', () => this.applyFilters());

        // Sort select
        UI.elements.sortSelect.addEventListener('change', () => this.applyFilters());

        // Export button
        UI.elements.exportBtn.addEventListener('click', () => this.exportCSV());
    },

    /**
     * Process uploaded file
     */
    async processFile(file) {
        UI.showProcessing();

        try {
            let dmData;
            
            if (file.name.endsWith('.zip')) {
                dmData = await Parser.extractFromZip(file);
            } else if (file.name.endsWith('.js')) {
                dmData = await Parser.parseJsFile(file);
            } else {
                throw new Error('Please upload a .zip or .js file');
            }

            // Process and classify DMs
            this.allCandidates = Classifier.processDMs(dmData);
            this.filteredCandidates = [...this.allCandidates];
            
            // Update UI
            UI.updateStats(this.allCandidates);
            UI.renderResults(this.filteredCandidates);
            UI.showDashboard();

        } catch (error) {
            alert('Error processing file: ' + error.message);
            UI.showUpload();
        }
    },

    /**
     * Apply filters and sorting
     */
    applyFilters() {
        const search = UI.elements.searchInput.value.toLowerCase();
        const filter = document.querySelector('.filter-btn.active').dataset.filter;
        const sort = UI.elements.sortSelect.value;

        // Apply filters
        this.filteredCandidates = this.allCandidates.filter(c => {
            // Search filter
            const searchMatch = !search || 
                c.handle.toLowerCase().includes(search) ||
                c.message.toLowerCase().includes(search) ||
                c.skills.some(s => s.toLowerCase().includes(search));

            // Category filter
            let categoryMatch = true;
            switch (filter) {
                case 'llm': 
                    categoryMatch = c.skills.includes('LLM / GenAI'); 
                    break;
                case 'backend': 
                    categoryMatch = c.skills.includes('Backend'); 
                    break;
                case 'intern': 
                    categoryMatch = c.role === 'intern'; 
                    break;
                case 'fulltime': 
                    categoryMatch = c.role === 'fulltime'; 
                    break;
                case 'github': 
                    categoryMatch = c.signals.github; 
                    break;
                case 'highscore': 
                    categoryMatch = c.score >= CONFIG.HIGH_SCORE_THRESHOLD; 
                    break;
            }

            return searchMatch && categoryMatch;
        });

        // Apply sorting
        switch (sort) {
            case 'score-desc':
                this.filteredCandidates.sort((a, b) => b.score - a.score);
                break;
            case 'score-asc':
                this.filteredCandidates.sort((a, b) => a.score - b.score);
                break;
            case 'role':
                this.filteredCandidates.sort((a, b) => a.role.localeCompare(b.role));
                break;
            case 'name':
                this.filteredCandidates.sort((a, b) => a.handle.localeCompare(b.handle));
                break;
        }

        UI.renderResults(this.filteredCandidates);
    },

    /**
     * Export results to CSV
     */
    exportCSV() {
        const headers = [
            'Handle', 'Message', 'Role', 'Skills', 'Score', 
            'Has GitHub', 'Has Portfolio', 'Has Resume', 'URLs'
        ];
        
        const rows = this.filteredCandidates.map(c => [
            c.handle,
            `"${c.message.replace(/"/g, '""')}"`,
            c.role,
            c.skills.join('; '),
            c.score,
            c.signals.github ? 'Yes' : 'No',
            c.signals.portfolio ? 'Yes' : 'No',
            c.signals.resume ? 'Yes' : 'No',
            c.urls.join('; ')
        ]);

        const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        
        // Create and download file
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dm-triage-export-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);

        UI.showToast('CSV downloaded!');
    },

    /**
     * Open Twitter profile by user ID
     */
    openProfile(userId) {
        const url = `https://twitter.com/intent/user?user_id=${userId}`;
        window.open(url, '_blank');
    },

    /**
     * Copy message snippet to find in DMs
     */
    findInDMs(messageSnippet) {
        navigator.clipboard.writeText(messageSnippet).then(() => {
            UI.showToast('📋 Copied! Now search this in your Twitter DMs');
        });
    },

    /**
     * Copy quick reply to clipboard
     */
    copyReply(text) {
        navigator.clipboard.writeText(text).then(() => {
            UI.showToast('Copied to clipboard!');
        });
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());