# Repository Guidelines

## Project Structure & Module Organization

The project is a vanilla JavaScript browser application demonstrating native JSON modules and modern browser platform features.
- Entry point: [index.html](file:///Users/vbey/ES-Playground/index.html)
- Main logic: [main.js](file:///Users/vbey/ES-Playground/main.js)
- Styling: [styles.css](file:///Users/vbey/ES-Playground/styles.css)
- Static assets: [assets/](file:///Users/vbey/ES-Playground/assets/) (SVG graphics and imagery)
- Data: [data/](file:///Users/vbey/ES-Playground/data/) (JSON modules and static datasets)

## Build, Test, and Development Commands

This project uses standard browser APIs without a bundler. Run a local static server to serve ES modules with proper MIME types:
- `python3 -m http.server 8000`: Starts local static web server at `http://localhost:8000`.

## Coding Style & Naming Conventions

There is no established language, formatter, linter, or indentation rule in this directory. Follow the conventions of the first committed toolchain and keep formatting consistent within each file. Add formatter and lint configuration to the repository, and document how to run them. Prefer descriptive file and symbol names; use the naming rules required by the selected language or framework.

## Testing Guidelines

No testing framework or coverage threshold is configured. Add tests alongside the first behavior they verify, choose a consistent naming pattern, and document the test command. Keep tests focused on observable behavior. If a coverage threshold is introduced, enforce it in the test configuration and state it here.

## Commit & Pull Request Guidelines

This directory is not currently a Git repository, so no commit message convention can be inferred from history. Once Git is initialized, use short, imperative commit subjects that describe the change. Pull requests should explain the purpose, summarize verification, and link related issues when available. Include screenshots for visible UI changes.
