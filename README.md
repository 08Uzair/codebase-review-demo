# Codebase Review Demo

A tiny, dependency-free task board for testing Codebase Intelligence's GitHub review flow. Serve this folder locally with `python -m http.server 8080` and open `http://localhost:8080`.

The GitHub repository intentionally has review examples: `main` has fragile saved-state loading, `feature/task-search` contains an unsafe HTML-rendering regression, and `feature/task-summary` counts completed tasks as open tasks. The two feature branches are opened as pull requests so both PR review and full-branch audit modes can be tried.
