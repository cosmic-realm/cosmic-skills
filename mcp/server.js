'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { stat, validateCatalog, verifySource } = require('../bin/integrity');
const { skills: CATALOG } = require('../registry/skills.json');
const { version: VERSION } = require('../package.json');
const { measure } = require('../context/measurement');

const ROOT = fs.realpathSync(path.resolve(__dirname, '..'));
const BY_NAME = new Map(CATALOG.map(s => [s.name, s]));
const DOMAINS = [...new Set(CATALOG.map(s => s.domain))].sort();
const SECTIONS = [
  'Activation',
  'When not to use',
  'Workflow',
  'Success criteria (measurable)',
  'Guardrails',
  'Context budget',
  'References'
];

const TOOLS = [
  {
    name: 'search_skills',
    description: 'Search 284 engineering skills on demand. Call before loading a skill; load only 1 primary match.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['query'],
      properties: {
        query: { type: 'string', description: 'Task or technology query' },
        domain: { type: 'string', enum: DOMAINS },
        profile: { type: 'string' },
        limit: { type: 'integer', minimum: 1, maximum: 10 }
      }
    }
  },
  {
    name: 'load_skill',
    description: 'Load verified SKILL.md instructions (or a single section) for one selected skill.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['name'],
      properties: {
        name: { type: 'string', description: 'Exact skill slug from search_skills' },
        section: { type: 'string', enum: SECTIONS }
      }
    }
  },
  {
    name: 'recommend_workspace',
    description: 'Detect active workspace stack and recommend minimal profiles and skills.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {}
    }
  }
];

function estimatedToolsTokens() {
  return measure(JSON.stringify(TOOLS, null, 2)).estimatedTokens;
}

function extractSection(markdown, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^## ${escaped}\\r?\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm');
  const m = markdown.match(re);
  return m ? `## ${heading}\n${m[1].trim()}\n` : null;
}

function callTool(name, args = {}, workspaceDir = ROOT) {
  if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('arguments must be an object');
  if (name === 'search_skills') {
    const { shortlist } = require('../context/planner');
    const query = args.query;
    if (typeof query !== 'string' || !query.trim()) throw new Error('query must be a non-empty string');
    if (args.domain !== undefined && !DOMAINS.includes(args.domain)) throw new Error('unknown domain: ' + args.domain);
    const limit = args.limit === undefined ? 5 : args.limit;
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 10) throw new Error('limit must be an integer between 1 and 10');
    const profile = args.profile === undefined ? 'complete' : args.profile;
    const pool = shortlist(query, { limit: args.domain ? 284 : limit, profile });
    const contextByName = new Map(require('../registry/context.json').skills.map(r => [r.name, r]));
    const matches = pool.candidates
      .filter(c => !args.domain || c.domain === args.domain)
      .slice(0, limit)
      .map(c => ({
        skill: c.skill,
        domain: c.domain,
        description: BY_NAME.get(c.skill).description,
        score: c.score,
        exclusionMatch: Boolean(c.exclusionMatch),
        inProfile: c.inProfile,
        estimatedBodyTokens: contextByName.get(c.skill)?.body.estimatedTokens ?? null
      }));
    return {
      guidance: 'Load only 1 primary skill with load_skill unless a distinct subtask requires a second.',
      ambiguous: pool.ambiguous,
      matches
    };
  }
  if (name === 'load_skill') {
    if (typeof args.name !== 'string' || !BY_NAME.has(args.name)) throw new Error('unknown skill: ' + args.name);
    if (args.section !== undefined && !SECTIONS.includes(args.section)) throw new Error('unknown section: ' + args.section);
    const skill = BY_NAME.get(args.name);
    const dir = verifySource(ROOT, skill);
    const content = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
    if (args.section) {
      const part = extractSection(content, args.section);
      if (!part) throw new Error('section not found: ' + args.section);
      return `# ${skill.name}\n\n${part}`;
    }
    return content;
  }
  if (name === 'recommend_workspace') {
    if (Object.keys(args).length > 0) throw new Error('recommend_workspace takes no arguments');
    const { detectWorkspace } = require('../bin/detect');
    const r = detectWorkspace(workspaceDir);
    return {
      signals: r.signals,
      recommendedProfiles: r.recommendedProfiles,
      skillCount: r.skillCount,
      selectedSkills: r.selectedSkills,
      estimatedMetadataTokens: r.estimatedMetadataTokens,
      estimatedSavingsPercent: r.estimatedSavingsPercent
    };
  }
  throw new Error('unknown tool: ' + name);
}

function handleMessage(msg, { workspaceDir = ROOT } = {}) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') {
    return { jsonrpc: '2.0', id: msg?.id ?? null, error: { code: -32600, message: 'Invalid Request' } };
  }
  const hasId = Object.hasOwn(msg, 'id');
  if (!hasId) return null; // JSON-RPC notification
  const reply = result => ({ jsonrpc: '2.0', id: msg.id, result });
  const fail = (code, message) => ({ jsonrpc: '2.0', id: msg.id, error: { code, message } });

  try {
    switch (msg.method) {
      case 'initialize': {
        const clientVersion = msg.params?.protocolVersion;
        const protocolVersion = ['2024-11-05', '2025-03-26', '2025-06-18'].includes(clientVersion) ? clientVersion : '2024-11-05';
        return reply({
          protocolVersion,
          capabilities: { tools: {}, resources: {} },
          serverInfo: { name: 'cosmic-skills', version: VERSION }
        });
      }
      case 'ping':
        return reply({});
      case 'tools/list':
        return reply({ tools: TOOLS });
      case 'tools/call': {
        const toolName = msg.params?.name;
        const toolArgs = msg.params?.arguments ?? {};
        try {
          const out = callTool(toolName, toolArgs, workspaceDir);
          const text = typeof out === 'string' ? out : JSON.stringify(out, null, 2);
          return reply({ content: [{ type: 'text', text }] });
        } catch (err) {
          return reply({ isError: true, content: [{ type: 'text', text: err.message }] });
        }
      }
      case 'resources/list':
        return reply({
          resources: CATALOG.map(s => ({
            uri: `skill://${s.name}`,
            name: s.name,
            description: s.description,
            mimeType: 'text/markdown'
          }))
        });
      case 'resources/read': {
        const uri = String(msg.params?.uri || '');
        const m = uri.match(/^skill:\/\/([a-z0-9-]+)$/);
        if (!m || !BY_NAME.has(m[1])) return fail(-32602, 'Unknown skill resource URI: ' + uri);
        const skill = BY_NAME.get(m[1]);
        const dir = verifySource(ROOT, skill);
        const text = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
        return reply({ contents: [{ uri, mimeType: 'text/markdown', text }] });
      }
      default:
        return fail(-32601, 'Method not found: ' + msg.method);
    }
  } catch (err) {
    return fail(-32603, err.message);
  }
}

function mcpConfig(workspaceDir) {
  const cliPath = path.join(ROOT, 'bin', 'install.js');
  const args = [cliPath, '--mcp'];
  if (workspaceDir) args.push('--dir', workspaceDir);
  return {
    mcpServers: {
      'cosmic-skills': {
        command: 'node',
        args
      }
    }
  };
}

function startStdioServer({ workspaceDir = process.cwd(), input = process.stdin, output = process.stdout } = {}) {
  if (!stat(workspaceDir)?.isDirectory()) throw new Error('workspace directory must be a real directory: ' + workspaceDir);
  const resolvedDir = fs.realpathSync(workspaceDir);
  validateCatalog(CATALOG);

  let buffer = Buffer.alloc(0);
  function send(payload, framed) {
    if (!payload) return;
    const json = JSON.stringify(payload);
    if (framed) {
      const len = Buffer.byteLength(json, 'utf8');
      output.write(`Content-Length: ${len}\r\n\r\n${json}`);
    } else {
      output.write(json + '\n');
    }
  }

  function processBuffer() {
    while (buffer.length > 0) {
      // Skip leading CR/LF whitespace between messages
      let start = 0;
      while (start < buffer.length && (buffer[start] === 10 || buffer[start] === 13 || buffer[start] === 32 || buffer[start] === 9)) start++;
      if (start > 0 && !buffer.subarray(0, start + 15).toString('ascii').startsWith('Content-Length:')) {
        buffer = buffer.subarray(start);
        if (!buffer.length) return;
      }
      const head = buffer.subarray(0, Math.min(buffer.length, 64)).toString('ascii');
      if (/^Content-Length:/i.test(head)) {
        const sepIdx = buffer.indexOf('\r\n\r\n');
        const altIdx = sepIdx === -1 ? buffer.indexOf('\n\n') : -1;
        const headerEnd = sepIdx !== -1 ? sepIdx : altIdx;
        const sepLen = sepIdx !== -1 ? 4 : 2;
        if (headerEnd === -1) return;
        const headerStr = buffer.subarray(0, headerEnd).toString('ascii');
        const m = headerStr.match(/Content-Length:\s*(\d+)/i);
        if (!m) { buffer = Buffer.alloc(0); send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Invalid Content-Length' } }, true); return; }
        const bodyLen = Number(m[1]);
        if (bodyLen > 1024 * 1024) { buffer = Buffer.alloc(0); send({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Message too large' } }, true); return; }
        if (buffer.length < headerEnd + sepLen + bodyLen) return;
        const rawJson = buffer.subarray(headerEnd + sepLen, headerEnd + sepLen + bodyLen).toString('utf8');
        buffer = buffer.subarray(headerEnd + sepLen + bodyLen);
        let parsed;
        try { parsed = JSON.parse(rawJson); }
        catch { send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, true); continue; }
        send(handleMessage(parsed, { workspaceDir: resolvedDir }), true);
      } else {
        const nl = buffer.indexOf(10); // '\n'
        if (nl === -1) {
          if (buffer.length > 1024 * 1024) { buffer = Buffer.alloc(0); send({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Message too large' } }, false); }
          return;
        }
        const line = buffer.subarray(0, nl).toString('utf8').trim();
        buffer = buffer.subarray(nl + 1);
        if (!line) continue;
        let parsed;
        try { parsed = JSON.parse(line); }
        catch { send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, false); continue; }
        send(handleMessage(parsed, { workspaceDir: resolvedDir }), false);
      }
    }
  }

  input.on('data', chunk => {
    buffer = Buffer.concat([buffer, Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)]);
    processBuffer();
  });
}

module.exports = { TOOLS, SECTIONS, estimatedToolsTokens, callTool, handleMessage, mcpConfig, startStdioServer };
