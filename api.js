// ============================================
// Matrix of Life - API Layer
// ============================================

const API = {
    /**
     * Fetches sheet data using Google Visualization API
     */
    async fetchSheet(sheetName) {
        const sheetId = window.CONFIG?.SHEET_ID;
        if (!sheetId) return null;

        const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;

        try {
            const response = await fetch(url);
            const text = await response.text();

            const jsonMatch = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?$/);
            if (!jsonMatch) throw new Error('Invalid response');

            const data = JSON.parse(jsonMatch[1]);
            if (data.status === 'error') throw new Error(data.errors?.[0]?.message);

            const table = data.table;
            const headers = table.cols.map(col => (col.label || col.id || '').toLowerCase().trim());

            return table.rows.map(row => {
                const obj = {};
                row.c.forEach((cell, i) => {
                    obj[headers[i]] = cell?.v ?? '';
                });
                return obj;
            });
        } catch (error) {
            console.error('[API] Fetch error:', error);
            throw error;
        }
    },

    /**
     * Fetches all public characters
     */
    async fetchCharacters() {
        try {
            const rows = await this.fetchSheet(window.CONFIG.SHEETS.CHARACTERS);
            if (!rows) return window.CELEBRITIES || [];

            console.log(`[API] Fetched ${rows.length} characters`);

            return rows
                .filter(c => c.is_public === true || c.is_public === 'TRUE')
                .map(c => ({
                    id: c.id,
                    name: c.name,
                    type: c.type || 'INTJ',
                    stage: c.stage || 'Adult',
                    level: parseInt(c.level) || 3,
                    photo: c.photo && c.photo !== '[URL]' ? c.photo : null,
                    desc: c.desc,
                    hasPath: true
                }));
        } catch (error) {
            console.error('[API] fetchCharacters failed:', error);
            return window.CELEBRITIES || [];
        }
    },

    /**
     * Fetches all paths from PathSteps sheet (separate rows format)
     */
    async fetchAllPaths(characterIds) {
        try {
            const rows = await this.fetchSheet(window.CONFIG.SHEETS.PATH_STEPS);
            if (!rows) return window.PATHS || {};

            console.log(`[API] Fetched ${rows.length} path steps`);

            const paths = {};

            // Group by character_id
            characterIds.forEach(id => {
                paths[id] = rows
                    .filter(s => s.character_id === id)
                    .sort((a, b) => (parseInt(a.step) || 0) - (parseInt(b.step) || 0))
                    .map(s => ({
                        step: parseInt(s.step) || 1,
                        name: s.name || `Step ${s.step}`,
                        type: s.type || 'INTJ',
                        stage: s.stage || 'Adult',
                        level: parseInt(s.level) || 3,
                        desc: s.desc || '',
                        context: s.context || '',
                        photo: s.photo && s.photo !== '[URL]' ? s.photo : null
                    }));
            });

            console.log('[API] Loaded paths for', Object.keys(paths).filter(k => paths[k].length > 0).length, 'characters');
            return paths;
        } catch (error) {
            console.error('[API] fetchAllPaths failed:', error);
            return window.PATHS || {};
        }
    }
};

window.API = API;
