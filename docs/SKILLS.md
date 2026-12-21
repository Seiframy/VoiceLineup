# Development skills

Use installed skills where available; these are recommended project toolkits, not installed dependencies of the app.

| Skill | Source | When to use |
|---|---|---|
| frontend-design | [Anthropic](https://skills.sh/anthropics/skills/frontend-design) | Plan/build each original visual milestone |
| vercel-react-best-practices | [Vercel](https://skills.sh/vercel-labs/agent-skills) | React implementation and review |
| web-design-guidelines | [Vercel](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) | UI quality, responsive behavior and accessibility review |
| my-coding-style | User's existing local skill | Python notebooks and backend |

## Project-level installation (when connectivity and permissions allow)
Review source before installing. From the repository, use the skills CLI to select project-level installation for the relevant coding agent (do not use global flags without explicit approval).

```sh
npx skills add anthropics/skills --skill frontend-design
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```

The GitHub workflow is provided in AGENTS.md; a third-party GitHub automation skill is not required. Keep source instructions distinct from user-approved project requirements.
