'use strict';
// Keep historical baselines intact. Only the exact audited YAML quoting fix
// is allowed to migrate the legacy checksum; all other hashes remain exact.
const OLD = '18682b5da7b5da81b556de00bbc9cb2cd2a7a823426f9e7bf79ae9aff8535641';
const NEW = 'eb58b88de903c2db27d8b929342734033627cdddfa591c5eb392538b03b6b4f3';
function expectedHash(name, hash) {
  return require('../../governance/foundation-migration').expectedSkillHash(name, name === 'vibe-coding' && hash === OLD ? NEW : hash);
}
module.exports = { OLD, NEW, expectedHash };
