/**
 * Classifier module for DM Triage
 * Handles role detection, skill tagging, and scoring
 */

const Classifier = {
    /**
     * Detect role type from message text
     */
    detectRole(text) {
        const lowerText = text.toLowerCase();
        
        for (const [role, keywords] of Object.entries(ROLE_KEYWORDS)) {
            for (const keyword of keywords) {
                if (lowerText.includes(keyword)) {
                    return role;
                }
            }
        }
        
        return 'unknown';
    },

    /**
     * Detect skills from message text
     */
    detectSkills(text) {
        const lowerText = text.toLowerCase();
        const detectedSkills = [];

        for (const [skill, keywords] of Object.entries(SKILL_KEYWORDS)) {
            for (const keyword of keywords) {
                if (lowerText.includes(keyword)) {
                    detectedSkills.push(skill);
                    break; // Only add each skill once
                }
            }
        }

        return detectedSkills;
    },

    /**
     * Detect signals (GitHub, portfolio, resume, etc.)
     */
    detectSignals(text, urls) {
        const lowerText = text.toLowerCase();
        const allText = lowerText + ' ' + urls.join(' ').toLowerCase();
        
        const signals = {};
        
        for (const [signal, keywords] of Object.entries(SIGNAL_KEYWORDS)) {
            signals[signal] = keywords.some(kw => allText.includes(kw));
        }

        // "Can Yap" signal - indicates good communication
        signals.canYap = text.length > 300 || 
                        text.includes('\n') || 
                        (text.match(/[.!?]/g) || []).length > 3;

        return signals;
    },

    /**
     * Calculate candidate score (0-100)
     */
    calculateScore(candidate) {
        let score = 0;

        // Skill matches (up to 40 points)
        score += Math.min(candidate.skills.length * 10, 40);

        // Role clarity (15 points)
        if (candidate.role !== 'unknown') {
            score += 15;
        }

        // Links present (25 points total)
        if (candidate.signals.github) score += 10;
        if (candidate.signals.portfolio) score += 8;
        if (candidate.signals.resume) score += 7;

        // Experience signals (15 points total)
        if (candidate.signals.experience) score += 8;
        if (candidate.signals.startup) score += 4;
        if (candidate.signals.research) score += 3;

        // Message quality (5 points)
        if (candidate.signals.canYap) score += 5;

        return Math.min(score, 100);
    },

    /**
     * Process all DMs and return classified candidates
     */
    processDMs(dmData) {
        const candidates = [];
        const seenUsers = new Set();

        for (const conversation of dmData) {
            const convo = conversation.dmConversation || conversation;
            const messages = convo.messages || [];
            
            for (const msgWrapper of messages) {
                const msg = msgWrapper.messageCreate;
                if (!msg) continue;

                // Skip duplicate senders
                const senderId = msg.senderId;
                if (seenUsers.has(senderId)) continue;
                seenUsers.add(senderId);

                const text = msg.text || '';
                const urls = Parser.extractUrls(text);
                
                // Build candidate object
                const candidate = {
                    id: senderId,
                    handle: `@user_${senderId.slice(-8)}`,
                    displayName: `User ${senderId.slice(-6)}`,
                    message: text,
                    timestamp: msg.createdAt || '',
                    urls: urls,
                    role: this.detectRole(text),
                    skills: this.detectSkills(text),
                    signals: this.detectSignals(text, urls),
                    score: 0
                };

                // Calculate score
                candidate.score = this.calculateScore(candidate);
                candidate.primarySkill = candidate.skills[0] || 'General';
                
                // Filter out very short messages
                if (text.trim().length >= CONFIG.MIN_MESSAGE_LENGTH) {
                    candidates.push(candidate);
                }
            }
        }

        // Sort by score descending
        return candidates.sort((a, b) => b.score - a.score);
    }
};