/**
 * UI module for DM Triage
 * Handles all DOM manipulation and rendering
 */

const UI = {
    // DOM element references
    elements: {},

    /**
     * Initialize DOM references
     */
    init() {
        this.elements = {
            uploadZone: document.getElementById('uploadZone'),
            fileInput: document.getElementById('fileInput'),
            processing: document.getElementById('processing'),
            statsBar: document.getElementById('statsBar'),
            controls: document.getElementById('controls'),
            resultsContainer: document.getElementById('resultsContainer'),
            resultsBody: document.getElementById('resultsBody'),
            searchInput: document.getElementById('searchInput'),
            sortSelect: document.getElementById('sortSelect'),
            exportBtn: document.getElementById('exportBtn'),
            toast: document.getElementById('toast')
        };
    },

    /**
     * Show processing spinner
     */
    showProcessing() {
        this.elements.uploadZone.style.display = 'none';
        this.elements.processing.classList.add('active');
    },

    /**
     * Hide processing and show dashboard
     */
    showDashboard() {
        this.elements.processing.classList.remove('active');
        this.elements.statsBar.classList.add('active');
        this.elements.controls.classList.add('active');
        this.elements.resultsContainer.classList.add('active');
    },

    /**
     * Reset to upload view
     */
    showUpload() {
        this.elements.uploadZone.style.display = 'block';
        this.elements.processing.classList.remove('active');
    },

    /**
     * Update statistics display
     */
    updateStats(candidates) {
        document.getElementById('totalDMs').textContent = candidates.length;
        document.getElementById('llmCount').textContent = 
            candidates.filter(c => c.skills.includes('LLM / GenAI')).length;
        document.getElementById('backendCount').textContent = 
            candidates.filter(c => c.skills.includes('Backend')).length;
        document.getElementById('internCount').textContent = 
            candidates.filter(c => c.role === 'intern').length;
        document.getElementById('fulltimeCount').textContent = 
            candidates.filter(c => c.role === 'fulltime').length;
        document.getElementById('highScoreCount').textContent = 
            candidates.filter(c => c.score >= CONFIG.HIGH_SCORE_THRESHOLD).length;
    },

    /**
     * Render results table
     */
    renderResults(candidates) {
        if (candidates.length === 0) {
            this.elements.resultsBody.innerHTML = `
                <tr>
                    <td colspan="8">
                        <div class="no-results">
                            <div class="no-results-icon">🔍</div>
                            <p>No candidates match your filters</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        this.elements.resultsBody.innerHTML = candidates.map(candidate => `
            <tr>
                <td><span class="handle">${this.escapeHtml(candidate.handle)}</span></td>
                <td>
                    <span class="preview-text">
                        ${this.escapeHtml(candidate.message.substring(0, 120))}${candidate.message.length > 120 ? '...' : ''}
                    </span>
                </td>
                <td><span class="role-badge role-${candidate.role}">${this.formatRole(candidate.role)}</span></td>
                <td>
                    <div class="skill-tags">
                        ${candidate.skills.slice(0, 3).map((skill, i) => 
                            `<span class="skill-tag ${i === 0 ? 'primary' : ''}">${skill}</span>`
                        ).join('')}
                    </div>
                </td>
                <td><span class="score-cell ${this.getScoreClass(candidate.score)}">${candidate.score}</span></td>
                <td>
                    <div class="flags">
                        <span class="flag ${candidate.signals.github ? 'active' : ''}" title="GitHub">💻</span>
                        <span class="flag ${candidate.signals.portfolio ? 'active' : ''}" title="Portfolio">🌐</span>
                        <span class="flag ${candidate.signals.resume ? 'active' : ''}" title="Resume">📄</span>
                        <span class="flag ${candidate.signals.experience ? 'active' : ''}" title="Experience">⭐</span>
                    </div>
                </td>
                <td>
                    <div class="quick-actions">
                        ${CONFIG.QUICK_REPLIES.map(reply => 
                            `<button class="action-btn" onclick="App.copyReply('${this.escapeHtml(reply.text)}')">${reply.label}</button>`
                        ).join('')}
                    </div>
                </td>
                <td>
                    <div class="profile-actions">
                        <button class="profile-btn" onclick="App.openProfile('${candidate.id}')" title="Open Twitter Profile">
                            👤 Profile
                        </button>
                        <button class="find-btn" onclick="App.findInDMs('${this.escapeHtml(candidate.message.substring(0, 50))}')" title="Copy text to search in DMs">
                            🔍 Find
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    /**
     * Format role for display
     */
    formatRole(role) {
        const labels = {
            intern: 'Intern',
            fulltime: 'Full-time',
            freelance: 'Freelance',
            unknown: 'Unknown'
        };
        return labels[role] || role;
    },

    /**
     * Get CSS class for score
     */
    getScoreClass(score) {
        if (score >= 70) return 'score-high';
        if (score >= 40) return 'score-medium';
        return 'score-low';
    },

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Show toast notification
     */
    showToast(message) {
        this.elements.toast.textContent = message;
        this.elements.toast.classList.add('show');
        setTimeout(() => this.elements.toast.classList.remove('show'), 2000);
    }
};