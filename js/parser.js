/**
 * Parser module for DM Triage
 * Handles ZIP and JS file parsing
 */

const Parser = {
    /**
     * Load external script dynamically
     */
    loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    },

    /**
     * Extract DM data from ZIP file
     */
    async extractFromZip(file) {
        // Load JSZip library if not available
        if (typeof JSZip === 'undefined') {
            await this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
        }
        
        const zip = await JSZip.loadAsync(file);
        
        // Possible paths for DM file in Twitter export
        const possiblePaths = [
            'data/direct-messages.js',
            'data/direct_messages.js',
            'direct-messages.js',
            'direct_messages.js'
        ];

        let dmFile = null;
        
        // Try known paths first
        for (const path of possiblePaths) {
            dmFile = zip.file(path);
            if (dmFile) break;
        }

        // Search for any file containing 'direct' and 'message'
        if (!dmFile) {
            zip.forEach((relativePath, file) => {
                if (relativePath.toLowerCase().includes('direct') && 
                    relativePath.toLowerCase().includes('message') &&
                    relativePath.endsWith('.js')) {
                    dmFile = file;
                }
            });
        }

        if (!dmFile) {
            throw new Error('Could not find direct-messages.js in the ZIP file');
        }

        const content = await dmFile.async('string');
        return this.parseJsContent(content);
    },

    /**
     * Parse JS file directly
     */
    async parseJsFile(file) {
        const content = await file.text();
        return this.parseJsContent(content);
    },

    /**
     * Parse JavaScript content to extract JSON data
     */
    parseJsContent(content) {
        // Twitter export format: window.YTD.direct_messages.part0 = [...]
        const match = content.match(/=\s*(\[[\s\S]*\])/);
        
        if (!match) {
            throw new Error('Could not parse DM data format');
        }
        
        try {
            return JSON.parse(match[1]);
        } catch (e) {
            throw new Error('Invalid JSON in DM file');
        }
    },

    /**
     * Extract URLs from text
     */
    extractUrls(text) {
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        return text.match(urlRegex) || [];
    }
};