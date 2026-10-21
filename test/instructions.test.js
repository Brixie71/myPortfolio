const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");

function read(relativePath) {
  return fs.readFileSync(path.join(projectRoot, relativePath), "utf8");
}

test("repo instruction files establish the SQA-approved full-stack portfolio workflow", () => {
  const expectedFiles = [
    "AGENTS.md",
    "AGENT.md",
    "CODEX.md",
    "CONTEXT-LOAD.md",
    "SKILLS.md",
    "agents/specialist/frontend-agent.md",
    "agents/specialist/backend-agent.md",
    "agents/specialist/security-agent.md",
    "agents/specialist/qa-agent.md",
    "governance/policies/coding-standards.md",
    "governance/policies/scope-control.md",
    "orchestration/state.md",
    "orchestration/router.md",
    "prompts/library/code-review.md",
    "tests/integration/build-check.md",
    "tests/manual/smoke-test.md",
    "docs/codex/project-context.md",
    "docs/codex/workflow.md",
    "docs/codex/prompting-guide.md",
    "CONTEXT.md",
    ".agents/skills/design-engineer-web-ui/SKILL.md",
    ".agents/skills/design-engineer-web-ui/agents/openai.yaml",
  ];

  expectedFiles.forEach((relativePath) => {
    assert.ok(fs.existsSync(path.join(projectRoot, relativePath)), `${relativePath} should exist`);
  });

  const agents = read("AGENTS.md");
  const agentAlias = read("AGENT.md");
  const codex = read("CODEX.md");
  const contextLoad = read("CONTEXT-LOAD.md");
  const skills = read("SKILLS.md");
  const projectContext = read("docs/codex/project-context.md");
  const workflow = read("docs/codex/workflow.md");
  const promptingGuide = read("docs/codex/prompting-guide.md");
  const context = read("CONTEXT.md");
  const webDesignSkill = read(".agents/skills/design-engineer-web-ui/SKILL.md");

  assert.match(agents, /QA-first portfolio/i);
  assert.match(agents, /Full-Stack Software Engineering/i);
  assert.match(agents, /SQA approval authority/i);
  assert.match(agents, /Review (?:->|→) Explain (?:->|→) Suggest (?:->|→) Wait (?:->|→) Do/i);
  assert.match(agents, /do not invent experience/i);
  assert.match(agents, /Express/i);
  assert.match(agents, /Ask (?:->|→) Suggest (?:->|→) Wait (?:->|→) Do/i);
  assert.match(agentAlias, /AGENTS\.md/i);
  assert.match(codex, /orchestration\/state\.md/i);
  assert.match(codex, /npm test/i);
  assert.match(codex, /owner-change review/i);
  assert.match(codex, /wait for explicit SQA approval/i);
  assert.match(contextLoad, /Homepage content/i);
  assert.match(contextLoad, /Portfolio claim,? (?:or )?profile wording/i);
  assert.match(skills, /Full-Stack Portfolio Developer/i);
  assert.match(skills, /Software Quality\s+Assurance/i);
  assert.match(skills, /Finding\s*:/i);
  assert.match(skills, /Approval\s*:/i);
  assert.doesNotMatch(skills, /Token usage:/i);
  assert.match(projectContext, /public\/css\/main\.css/i);
  assert.match(workflow, /test before changing behavior/i);
  assert.match(promptingGuide, /Good Prompt/i);
  assert.match(context, /CONTEXT-LOAD\.md/i);
  assert.match(webDesignSkill, /Senior Software Engineer/i);
  assert.match(webDesignSkill, /UI\/UX/i);
  assert.match(webDesignSkill, /QA-first/i);
});
