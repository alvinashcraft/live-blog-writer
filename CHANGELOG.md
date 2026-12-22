# Change Log

All notable changes to the "live-blog-writer" extension will be documented in this file.

## [1.5.0] - 2026-12-22

### Added

- Polish and Czech translations for commands, settings, prompts, messages and editor panels.
- Automated checks for missing translations, placeholders and icons in all seven translated locales.

### Changed

- Publishing a GitHub release now builds one VSIX, publishes it to Visual Studio Marketplace and Open VSX using Trusted Publishing (OIDC), and attaches it to the release.
- Updated Markdown rendering, TypeScript, Webpack, linting and publishing dependencies. The minimum VS Code version remains 1.85.0.
- Ghost now shows published and scheduled statuses in the selected display language.

## [1.4.2] - 2026-12-04

### 🔒 Security

- **Removed bundled Google OAuth client credentials**: The Blogger OAuth client secret was previously compiled into the published extension package. The extension no longer embeds any OAuth client credentials.

### ⚠️ Breaking Changes

- **Blogger users must now supply their own Google OAuth client**: Create a Client ID and Client Secret by following the [Google OAuth Setup Guide](docs/GOOGLE_OAUTH_SETUP.md), then run "Live Blog Writer: Set Blogger OAuth Credentials". Credentials are stored in VS Code SecretStorage.
- Existing Blogger sign-ins made with the previously bundled credentials will need to be re-established with your own OAuth client.

### 🔧 Changed

- Renamed the "Set Custom Blogger Credentials (Advanced)" command to "Set Blogger OAuth Credentials" and replaced "Revert to Default" with "Remove Credentials"
- The startup warning for Blogger now offers to configure credentials directly
- Added missing translations for the "Blogger OAuth credentials are not configured" error, the Dev.to publish success message (without URL), and "Unknown error"
- Removed the build-time credential injection (webpack `DefinePlugin`, `scripts/inject-credentials.js`, `scripts/get-secrets-from-keyvault.ps1`, `.env.example`) and the `dotenv` dev dependency
- Removed the obsolete Azure Key Vault credential injection docs
- Updated dependencies, resolving all runtime security advisories (axios 1.22, follow-redirects, markdown-it 15)
- Updated dev tooling (ESLint, typescript-eslint, webpack, webpack-cli, ovsx, @vscode/test-electron, @vscode/vsce)
- Removed `@types/markdown-it` (markdown-it 15 ships its own type definitions)
- Resized the extension icon to 256×256 (from a 1.4 MB 1024×1024 PNG to 30 KB) to meet the Marketplace's 1 MB icon size limit

### 📚 Documentation

- Replaced the retired Shields.io Visual Studio Marketplace badges in the README with [vsmarketplacebadges.dev](https://vsmarketplacebadges.dev) badges and added Open VSX badges

## [1.4.1] - 2026-07-19

### 🔧 Changed

- Updated TypeScript to the latest stable 6.x release
- Updated runtime and development dependencies
- Migrated the ESLint configuration to the current flat config format
- Added `npm run publish:all` to publish a packaged extension to both the Visual Studio Marketplace and Open VSX Registry

## [1.4.0] - 2026-03-01

### ✨ Added

- **Localization: German, Portuguese, Italian, French**: Four new languages added to the extension
  - German (de) — `package.nls.de.json` + `l10n/bundle.l10n.de.json`
  - Portuguese (pt) — `package.nls.pt.json` + `l10n/bundle.l10n.pt.json`
  - Italian (it) — `package.nls.it.json` + `l10n/bundle.l10n.it.json`
  - French (fr) — `package.nls.fr.json` + `l10n/bundle.l10n.fr.json`
  - Extension now supports 6 languages total (English, Spanish, German, Portuguese, Italian, French)

### 🔧 Changed

- **Improved localization coverage**: Localized previously hardcoded webview UI strings
  - Blog Editor panel: labels, buttons, hints, and status options now localized
  - Blog Connections panel: headings, form labels, buttons, messages, and platform field labels now localized
  - Webview inline JavaScript strings now localized via injected constants
  - "Last modified:" prefix in draft listings now localized
- Updated marketplace keywords to include new language names

### 📚 Documentation

- Updated README.md with all 6 supported languages
- Updated roadmap to reflect completed language translations
- Added localization contribution guide to CONTRIBUTING.md
- Updated CHANGELOG.md with v1.4.0 release notes

## [1.3.0] - 2026-02-07

### ✨ Added

- **Localization Support (English + Spanish)**: Full internationalization infrastructure
  - All commands, settings, and UI strings are now localizable
  - Spanish (es) translation included out of the box
  - Uses VS Code's native l10n API for source code strings
  - `package.nls.json` / `package.nls.es.json` for package manifest strings
  - `l10n/bundle.l10n.es.json` for runtime strings
  - Ready for additional languages via community contributions
- **Keyboard Shortcuts**: Three new keybindings for common workflows
  - `Ctrl+Alt+N` / `Cmd+Alt+N` — New Blog Post
  - `Ctrl+Alt+S` / `Cmd+Alt+S` — Save Draft
  - `Ctrl+Alt+P` / `Cmd+Alt+P` — Publish Post
- **Post Templates**: Save and reuse post templates
  - New command: "Live Blog Writer: Save as Template" — captures current editor content as a reusable template
  - New command: "Live Blog Writer: New Post from Template" — create a new post pre-populated from a saved template
  - Templates stored locally in `Documents/LiveBlogWriter/Templates/`
  - Template metadata index for quick listing

### 🔧 Changed

- Commands now use `category` + `title` format (e.g., "Live Blog Writer: New Blog Post" appears as category "Live Blog Writer", title "New Blog Post" in the Command Palette)
- Improved marketplace listing with additional keywords and updated description
- Updated documentation with new features and keyboard shortcuts

### 📚 Documentation

- Updated README.md with localization, keybinding, and template feature documentation
- Added CHANGELOG.md to project root for VS Code Marketplace visibility
- Updated docs/CHANGELOG.md with v1.3.0 release notes
- Updated roadmap to reflect completed features

## [1.2.0] - 2026-01-22

### ✨ Added

- **Edit Published Posts**: New feature to edit posts that have already been published
  - New command: "Live Blog Writer: Edit Published Post"
  - "Load Published Post" button in the blog editor toolbar
  - Webview-based post selector popup with blog dropdown and post list
  - Fetches 10 most recent published posts from selected blog
  - Supports WordPress, Blogger, Ghost, and Dev.to (Substack read-only)
  - Seamless workflow: fetch post → edit → republish
  - "View Post" button in success message to open updated post in browser
  - WordPress: Fetches and preserves tag and category names

### 🔧 Changed

- Enhanced all service APIs with `getPosts()` and `getPost()` methods
- Added `getTagNames()` and `getCategoryNames()` methods to WordPressService
- Standardized `updatePost()` methods across all platforms
- Improved error messages and validation throughout
- Added platform-specific ID type conversion for consistency

### 📚 Documentation

- Added comprehensive guide: `docs/EDITING_PUBLISHED_POSTS.md`
- Added implementation summary: `docs/EDIT_FEATURE_SUMMARY.md`
- Updated README with edit feature description and usage
- Updated roadmap and known limitations

## [1.1.0] - 2025-12-14

### ✨ Added

- **Markdown Editor (EasyMDE)**: New Markdown editing mode alongside the existing HTML (TinyMCE) editor
  - Content format selector (HTML / Markdown)
  - Drafts persist the selected content format
- **Dev.to Platform Support**: Publish Markdown posts to Dev.to
  - Dev.to API key support stored securely via VS Code Secret Storage
  - New command: "Live Blog Writer: Set Dev.to API Key"

### 🔧 Changed

- **Markdown Publishing to HTML Platforms**: When writing in Markdown, the extension converts Markdown → HTML at publish time for WordPress, Blogger, Ghost, and Substack

### 📚 Documentation

- Added docs for Markdown editor usage and Dev.to setup
- Updated root README with the new platform and editor mode

## [1.0.0] - 2025-12-07

### 🎉 Major Release - Production Ready

First stable release with verified publishing support for all four platforms: WordPress, Blogger, Ghost, and Substack.

### ✨ Added

- **Visual Blog Connections Manager**: New webview interface for managing all blog configurations
- **Ghost Platform Support**: Full integration with Ghost blogging platform
- **Substack Platform Support**: Newsletter and blog publishing
- **Multi-Blog Management**: Configure multiple blogs across different platforms
- **Migration Tool**: Seamless migration from legacy single-blog settings
- **Enhanced Documentation**: Comprehensive guides for all platforms

### 🔧 Changed

- **Substack Authentication**: Cookie-based auth now recommended over email/password
- **Blog Configuration**: New multi-blog system replaces legacy single-blog settings
- **Markdown Documentation**: All docs now use consistent "1." notation for numbered lists

### ❌ Removed

- **Medium Platform Support**: Removed due to API deprecation

### 🐛 Fixed

- **Substack Hostname Handling**: Fixed `getaddrinfo ENOTFOUND` error
- **Substack Authentication**: Improved error handling for 401/403 errors
- **Package.json**: Removed trailing comma causing lint errors

## [0.0.1] - 2025-10-21

### Added

- Initial release of Live Blog Writer extension
- WYSIWYG editor powered by TinyMCE
- Support for WordPress and Blogger publishing
- Left metadata panel for post details
- Auto-save functionality (every 30 seconds)
- Secure credential storage using VS Code Secret Storage
