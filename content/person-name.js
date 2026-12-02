const normalizePersonName = value => String(value || '').replace(/\b(?:Dr\.?\s+)?Santi\s+Dharmaputra,\s*Ph\.?\s*D\b(?:\s+Dharmaputra,\s*Ph\.?\s*D\b)*/gi, 'Santi Dharmaputra, PhD').replace(/\bPHD\b/g, 'PhD');

module.exports = {normalizePersonName};
