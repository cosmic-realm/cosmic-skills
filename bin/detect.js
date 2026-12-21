'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { stat, safePath } = require('./integrity');
const { selectProfile } = require('./profiles');
const { skills: CATALOG } = require('../registry/skills.json');
const MAX_MANIFEST_BYTES = 256 * 1024;
const STARTER_SKILLS = [
  'debugging-root-cause', 'code-review', 'docs-source-verification',
  'spec-driven-planning', 'task-breakdown', 'vibe-coding', 'tdd', 'git-version-control'
];

function readBoundedText(base, rel) {
  let target;
  try { target = safePath(base, path.join(base, ...rel.split('/'))); }
  catch { return null; }
  const st = stat(target);
  if (!st || !st.isFile() || st.size > MAX_MANIFEST_BYTES) return null;
  return fs.readFileSync(target, 'utf8');
}

function hasFile(base, rel) {
  try {
    const target = safePath(base, path.join(base, ...rel.split('/')));
    return Boolean(stat(target));
  } catch { return false; }
}

function hasWorkflowFiles(base) {
  try {
    const wf = safePath(base, path.join(base, '.github', 'workflows'));
    if (!stat(wf)?.isDirectory()) return false;
    return fs.readdirSync(wf).some(n => /\.ya?ml$/i.test(n) && stat(path.join(wf, n))?.isFile());
  } catch { return false; }
}

function hasTerraform(base) {
  try {
    if (stat(safePath(base, path.join(base, 'terraform')))?.isDirectory()) return true;
    return fs.readdirSync(base).some(n => /\.tf$/i.test(n) && stat(path.join(base, n))?.isFile());
  } catch { return false; }
}

function detectWorkspace(requestedBase) {
  if (!stat(requestedBase)?.isDirectory()) throw new Error('target directory must be a real directory: ' + requestedBase);
  const base = fs.realpathSync(requestedBase);
  const signals = [];
  const profiles = new Set();
  const extras = new Set();

  // 1. Java / JVM signals
  const pom = readBoundedText(base, 'pom.xml');
  const gradle = readBoundedText(base, 'build.gradle') || readBoundedText(base, 'build.gradle.kts');
  if (pom !== null || gradle !== null || hasFile(base, 'mvnw') || hasFile(base, 'gradlew')) {
    signals.push(pom !== null ? 'pom.xml' : 'gradle');
    profiles.add('java-saas');
  }

  // 2. Node.js / Frontend / JS-TS AI signals
  const pkgRaw = readBoundedText(base, 'package.json');
  if (pkgRaw !== null) {
    let deps = {};
    try {
      const pkg = JSON.parse(pkgRaw);
      deps = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.peerDependencies };
    } catch { /* ignore malformed user package.json */ }
    const hasDep = list => list.some(d => Object.hasOwn(deps, d));
    if (hasDep(['react', 'react-dom', 'next', 'vue', 'svelte', 'vite', '@angular/core', 'tailwindcss'])) {
      signals.push('package.json:frontend');
      profiles.add('frontend-delivery');
    }
    if (hasDep(['express', 'fastify', '@nestjs/core', 'koa', 'hono', 'pg', 'mysql2', 'prisma', '@prisma/client', 'ioredis', 'redis', 'kafkajs', 'amqplib', '@aws-sdk/client-s3'])) {
      signals.push('package.json:node-backend');
      profiles.add('node-backend');
    }
    if (hasDep(['openai', '@anthropic-ai/sdk', 'ai', 'langchain', '@langchain/core', '@langchain/langgraph'])) {
      signals.push('package.json:ai');
      profiles.add('agent-rag');
    }
    if (hasDep(['@modelcontextprotocol/sdk'])) { signals.push('package.json:mcp'); extras.add('mcp-engineering'); }
    if (hasDep(['@playwright/test', 'playwright'])) extras.add('playwright-testing');
    if (hasDep(['cypress'])) extras.add('cypress-testing');
    if (Object.keys(deps).length > 0 && !profiles.has('frontend-delivery') && !profiles.has('node-backend')) {
      signals.push('package.json:nodejs');
      extras.add('nodejs-engineering');
      extras.add('javascript-engineering');
      if (hasFile(base, 'tsconfig.json') || hasDep(['typescript'])) extras.add('typescript-engineering');
    }
  } else if (hasFile(base, 'tsconfig.json')) {
    signals.push('tsconfig.json');
    extras.add('typescript-engineering');
  }

  // 3. Python / FastAPI / AI signals
  const pyText = [readBoundedText(base, 'pyproject.toml'), readBoundedText(base, 'requirements.txt'), readBoundedText(base, 'Pipfile')].filter(Boolean).join('\n').toLowerCase();
  if (pyText) {
    if (/\b(fastapi|uvicorn|langchain|langgraph|openai|anthropic|llama[-_]index|qdrant|pgvector|chromadb)\b/.test(pyText)) {
      signals.push('python:ai-or-fastapi');
      profiles.add('python-ai-backend');
    } else {
      signals.push('python');
      extras.add('python-engineering');
      extras.add('tdd');
      if (/\b(django|flask|sqlalchemy|alembic|psycopg)\b/.test(pyText)) {
        extras.add('rest-api-design');
        extras.add('postgresql-schema-design');
        extras.add('database-migrations');
      }
    }
  }

  // 4. Infrastructure / Platform signals
  if (['Dockerfile', 'compose.yaml', 'compose.yml', 'docker-compose.yml', 'docker-compose.yaml'].some(f => hasFile(base, f))) {
    signals.push('docker');
    extras.add('devops-docker');
  }
  if (hasWorkflowFiles(base)) {
    signals.push('github-actions');
    extras.add('ci-cd-github-actions');
  }
  const tf = hasTerraform(base), helm = hasFile(base, 'Chart.yaml');
  if (tf) { signals.push('terraform'); extras.add('terraform-opentofu'); }
  if (helm) { signals.push('helm'); extras.add('helm-packaging'); }
  if ((tf || helm) && profiles.size === 0) profiles.add('production-platform');
  if (hasFile(base, 'dbt_project.yml')) { signals.push('dbt'); extras.add('analytics-transformation-dbt'); }
  if (hasFile(base, '.git')) { signals.push('git'); extras.add('git-version-control'); }

  // 5. Combine selected skills (or lean universal starter set when no app profile matched)
  const selectedNames = new Set();
  for (const p of profiles) for (const s of selectProfile(p)) selectedNames.add(s.name);
  if (profiles.size === 0) for (const name of STARTER_SKILLS) selectedNames.add(name);
  for (const name of extras) selectedNames.add(name);

  const skills = CATALOG.filter(s => selectedNames.has(s.name));
  const contextRegistry = require('../registry/context.json');
  const byContext = new Map(contextRegistry.skills.map(r => [r.name, r]));
  const fullTokens = contextRegistry.skills.reduce((n, r) => n + r.metadata.estimatedTokens, 0);
  const selectedTokens = skills.reduce((n, s) => n + (byContext.get(s.name)?.metadata.estimatedTokens || 0), 0);
  const mcpTokens = require('../mcp/server').estimatedToolsTokens();

  return {
    schema_version: 1,
    base,
    fallbackStarterUsed: profiles.size === 0,
    signals,
    recommendedProfiles: [...profiles],
    skillCount: skills.length,
    catalogueSize: CATALOG.length,
    selectedSkills: skills.map(s => s.name),
    skills,
    estimatedMetadataTokens: selectedTokens,
    fullCatalogueMetadataTokens: fullTokens,
    estimatedSavingsPercent: Number(((1 - selectedTokens / fullTokens) * 100).toFixed(1)),
    mcpRouterEstimatedTokens: mcpTokens,
    mcpSavingsPercent: Number(((1 - mcpTokens / fullTokens) * 100).toFixed(1))
  };
}

function formatRecommendation(r) {
  return [
    `Cosmic Skills workspace recommendation (${r.base})`,
    `Detected signals: ${r.signals.length ? r.signals.join(', ') : 'none (using minimal starter set)'}`,
    `Recommended profiles: ${r.recommendedProfiles.length ? r.recommendedProfiles.join(', ') : 'starter-minimal (8 universal skills)'}`,
    `Selected skills: ${r.skillCount} of ${r.catalogueSize}`,
    `Discovery metadata footprint: ~${r.estimatedMetadataTokens} estimated tokens vs ~${r.fullCatalogueMetadataTokens} full catalogue (${r.estimatedSavingsPercent}% reduction)`,
    `On-demand MCP router footprint: ~${r.mcpRouterEstimatedTokens} estimated tokens (${r.mcpSavingsPercent}% reduction; run with --print-mcp-config)`
  ].join('\n');
}

module.exports = { detectWorkspace, formatRecommendation, STARTER_SKILLS };
