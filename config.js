// ============================================
// Matrix of Life - Configuration
// ============================================

const CONFIG = {
    // --- Google Sheets Settings ---
    // Sheet ID from URL: https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit
    SHEET_ID: '162jS2c_Z7Q6aV42ajt0lfoZjzDiXcDFr7z5YjRkJKbk',

    // Sheet names (must match exactly as in Google Sheets tabs)
    SHEETS: {
        CHARACTERS: 'Characters',
        PATH_STEPS: 'PathSteps'
    },

    // --- Matrix Constants (DO NOT CHANGE) ---
    ARCHETYPES: [
        'INTJ', 'INTP', 'ENTJ', 'ENTP', // Analysts
        'INFJ', 'INFP', 'ENFJ', 'ENFP', // Diplomats
        'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', // Sentinels
        'ISTP', 'ISFP', 'ESTP', 'ESFP'  // Explorers
    ],

    STAGES: [
        'Infant', 'Child', 'Preschool', 'School',
        'Teen', 'Young Adult', 'Adult', 'Elder'
    ],

    LEVELS: {
        1: 'Ideal',
        2: 'Thriving',
        3: 'Stability',
        4: 'Stagnation',
        5: 'Frustration',
        6: 'Dysfunction',
        7: 'Horror'
    },

    // --- Visual Settings ---
    COLORS: {
        background: 0x050505,
        grid: 0x222222,
        user: 0xff0066,
        celebrity: 0x00ccff,
        connection: 0x333333
    }
};

// Export for use in other modules
window.CONFIG = CONFIG;
