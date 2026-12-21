'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');
const { selectProfile, listProfiles, validateProfiles } = require('../bin/profiles');
const { detectWorkspace } = require('../bin/detect');
const { estimatedToolsTokens, handleMessage } = require('../mcp/server');

const ROOT = path.resolve(__dirname, '..');
const BIN = path.join(ROOT, 'bin', 'install.js');

function temp(t) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cosmic-smart-'));
  t.after(() => fs.rmSync(d, { recursive: true, force: true }));
  return d;
}

function runCli(cwd, ...args) {
  return spawnSync(process.execPath, [BIN, ...args], { cwd, encoding: 'utf8' });
}

test('java-saas excludes Node/Python skills and agent-rag includes LangChain/LangGraph', () => {
  const javaNames = new Set(selectProfile('java-saas').map(s => s.name));
  for (const forbidden of ['nodejs-engineering', 'expressjs-engineering', 'python-engineering', 'fastapi-engineering']) {
    assert.equal(javaNames.has(forbidden), false, 'java-saas should exclude ' + forbidden);
  }
  for (const expected of ['java-engineering', 'spring-boot-engineering', 'saas-multi-tenancy', 'keycloak-engineering']) {
    assert.equal(javaNames.has(expected), true, 'java-saas should include ' + expected);
  }

  const agentRagNames = new Set(selectProfile('agent-rag').map(s => s.name));
  assert.equal(agentRagNames.has('langchain-engineering'), true);
  assert.equal(agentRagNames.has('langgraph-engineering'), true);

  const nodeNames = new Set(selectProfile('node-backend').map(s => s.name));
  assert.equal(nodeNames.has('nodejs-engineering'), true);
  assert.equal(nodeNames.has('expressjs-engineering'), true);
  assert.equal(nodeNames.has('spring-boot-engineering'), false);

  const pyNames = new Set(selectProfile('python-ai-backend').map(s => s.name));
  assert.equal(pyNames.has('python-engineering'), true);
  assert.equal(pyNames.has('fastapi-engineering'), true);
  assert.equal(pyNames.has('langgraph-engineering'), true);
  assert.equal(pyNames.has('java-engineering'), false);

  assert.equal(listProfiles().length, 7);
  const bad = structuredClone(require('../registry/profiles.json'));
  bad.profiles['java-saas'].exclude = ['java-engineering'];
  bad.profiles['java-saas'].include = [...bad.profiles['java-saas'].include, 'java-engineering'];
  assert.throws(() => validateProfiles(bad), /conflicting/);
});

test('detectWorkspace selects minimal stack skills for Java, Node, Python, Frontend, and empty dirs', t => {
  // Empty dir -> 8 universal starter skills
  const emptyDir = temp(t);
  const emptyRec = detectWorkspace(emptyDir);
  assert.equal(emptyRec.fallbackStarterUsed, true);
  assert.equal(emptyRec.skillCount, 8);
  assert.ok(emptyRec.estimatedSavingsPercent > 90);

  // Java Maven project
  const javaDir = temp(t);
  fs.writeFileSync(path.join(javaDir, 'pom.xml'), '<project></project>');
  fs.writeFileSync(path.join(javaDir, 'Dockerfile'), 'FROM eclipse-temurin:21');
  const javaRec = detectWorkspace(javaDir);
  assert.deepEqual(javaRec.recommendedProfiles, ['java-saas']);
  assert.ok(javaRec.selectedSkills.includes('devops-docker'));
  assert.ok(!javaRec.selectedSkills.includes('fastapi-engineering'));

  // Node + Express + React fullstack project
  const nodeDir = temp(t);
  fs.writeFileSync(path.join(nodeDir, 'package.json'), JSON.stringify({
    dependencies: { express: '^5.0.0', react: '^19.0.0' },
    devDependencies: { '@playwright/test': '^1.50.0' }
  }));
  const nodeRec = detectWorkspace(nodeDir);
  assert.deepEqual(nodeRec.recommendedProfiles.sort(), ['frontend-delivery', 'node-backend']);
  assert.ok(nodeRec.selectedSkills.includes('playwright-testing'));

  // Python + FastAPI + LangGraph project
  const pyDir = temp(t);
  fs.writeFileSync(path.join(pyDir, 'pyproject.toml'), '[project]\ndependencies = ["fastapi", "langgraph"]\n');
  const pyRec = detectWorkspace(pyDir);
  assert.deepEqual(pyRec.recommendedProfiles, ['python-ai-backend']);
  assert.ok(pyRec.selectedSkills.includes('fastapi-engineering'));
  assert.ok(pyRec.selectedSkills.includes('langgraph-engineering'));
});

test('CLI --recommend is read-only and --auto installs only detected stack skills', t => {
  const d = temp(t);
  fs.writeFileSync(path.join(d, 'pyproject.toml'), '[project]\ndependencies = ["fastapi"]\n');
  const recOut = runCli(d, '--recommend', '--json');
  assert.equal(recOut.status, 0, recOut.stderr);
  const parsed = JSON.parse(recOut.stdout);
  assert.deepEqual(parsed.recommendedProfiles, ['python-ai-backend']);
  assert.ok(!fs.existsSync(path.join(d, '.agents')));

  const autoOut = runCli(d, '--tool', 'codex', '--auto');
  assert.equal(autoOut.status, 0, autoOut.stderr);
  const installed = fs.readdirSync(path.join(d, '.agents', 'skills')).filter(n => !n.startsWith('.')).sort();
  assert.equal(installed.length, parsed.skillCount);
  assert.ok(installed.includes('fastapi-engineering'));
  assert.ok(!installed.includes('spring-boot-engineering'));

  assert.equal(runCli(d, '--auto', '--pack', 'backend').status, 1);
  assert.equal(runCli(d, '--recommend', '--force').status, 1);
});

test('MCP router keeps tool schema below 250 tokens and handles search, load, section, and workspace over stdio', async t => {
  assert.ok(estimatedToolsTokens() < 250, `MCP tool schema too large: ${estimatedToolsTokens()}`);

  // Direct handler checks
  const searchRes = handleMessage({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'search_skills', arguments: { query: 'FastAPI Pydantic routes', limit: 3 } } });
  const searchPayload = JSON.parse(searchRes.result.content[0].text);
  assert.equal(searchPayload.matches[0].skill, 'fastapi-engineering');

  const sectionRes = handleMessage({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'load_skill', arguments: { name: 'fastapi-engineering', section: 'Guardrails' } } });
  assert.match(sectionRes.result.content[0].text, /^# fastapi-engineering\n\n## Guardrails/m);
  assert.ok(!sectionRes.result.content[0].text.includes('## Workflow'));

  const badRes = handleMessage({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'load_skill', arguments: { name: 'nonexistent' } } });
  assert.equal(badRes.result.isError, true);

  // Real spawned --mcp subprocess test with both newline JSON-RPC and Content-Length framing
  const ws = temp(t);
  fs.writeFileSync(path.join(ws, 'pom.xml'), '<project></project>');
  const proc = spawn(process.execPath, [BIN, '--mcp', '--dir', ws], { stdio: ['pipe', 'pipe', 'pipe'] });
  t.after(() => proc.kill());

  const responses = [];
  await new Promise((resolve, reject) => {
    let outBuf = '';
    const timeout = setTimeout(() => reject(new Error('MCP stdio timeout; got: ' + outBuf)), 8000);
    proc.stdout.on('data', chunk => {
      outBuf += chunk.toString('utf8');
      const lines = outBuf.split('\n').filter(l => l.trim().startsWith('{'));
      if (lines.length >= 2 && outBuf.includes('Content-Length:')) {
        clearTimeout(timeout);
        for (const l of lines) {
          try { responses.push(JSON.parse(l)); } catch { /* ignore framed tail */ }
        }
        resolve();
      }
    });
    proc.on('error', reject);

    // 1. Newline-delimited initialize + notification + recommend_workspace
    proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 10, method: 'initialize', params: { protocolVersion: '2024-11-05' } }) + '\n');
    proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
    proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 11, method: 'tools/call', params: { name: 'recommend_workspace', arguments: {} } }) + '\n');
    // 2. Content-Length framed tools/list
    const body = JSON.stringify({ jsonrpc: '2.0', id: 12, method: 'tools/list' });
    proc.stdin.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
  });

  const initMsg = responses.find(r => r.id === 10);
  assert.equal(initMsg.result.serverInfo.name, 'cosmic-skills');
  const recMsg = responses.find(r => r.id === 11);
  assert.deepEqual(JSON.parse(recMsg.result.content[0].text).recommendedProfiles, ['java-saas']);
});
