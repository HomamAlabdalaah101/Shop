// In-memory Token-Blacklist für ungültige/abgemeldete Tokens.
// In Production: Redis verwenden, damit Blacklist serverübergreifend gilt.
const blacklist = new Set();

module.exports = {
  add: (token) => blacklist.add(token),
  has: (token) => blacklist.has(token),
};
