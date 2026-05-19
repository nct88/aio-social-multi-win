'use strict';

const fs = require('fs');
const path = require('path');

const DEFAULTS = {
    donateApiBase: '',
    donatePageUrl: '',
    logApiUrl: '',
    supportUrl: 'https://github.com/nct88/aio-social-multi-win/issues'
};

const ENV_KEYS = {
    donateApiBase: 'AIOSOCIAL_DONATE_API',
    donatePageUrl: 'AIOSOCIAL_DONATE_URL',
    logApiUrl: 'AIOSOCIAL_LOG_API',
    supportUrl: 'AIOSOCIAL_SUPPORT_URL'
};

function loadLocalConfig() {
    try {
        const configFile = path.join(__dirname, 'app-config.local.json');
        if (!fs.existsSync(configFile)) return {};
        const parsed = JSON.parse(fs.readFileSync(configFile, 'utf8'));
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (err) {
        console.warn('[Config] Unable to read app-config.local.json:', err.message);
        return {};
    }
}

const localConfig = loadLocalConfig();

function readOption(key) {
    const envValue = process.env[ENV_KEYS[key]];
    if (typeof envValue === 'string' && envValue.trim()) return envValue.trim();
    const localValue = localConfig[key];
    if (typeof localValue === 'string' && localValue.trim()) return localValue.trim();
    return DEFAULTS[key];
}

module.exports = {
    donateApiBase: readOption('donateApiBase'),
    donatePageUrl: readOption('donatePageUrl'),
    logApiUrl: readOption('logApiUrl'),
    supportUrl: readOption('supportUrl')
};
