# Publishing Live Blog Writer

[Publish Extension](publish.yml) publishes one VSIX to Visual Studio Marketplace and Open VSX using GitHub Actions OIDC. Neither registry needs a stored publishing token in GitHub.

## Release process

1. Update the version in [`package.json`](../../package.json) and the [changelog](../../CHANGELOG.md), run `npm test` and `npm run package`, and merge to `main`.
1. In [GitHub Releases](https://github.com/alvinashcraft/live-blog-writer/releases/new), choose **Create new tag** (for example, `v1.5.0`) targeting the merged commit. Select **Set as a pre-release** if appropriate, then publish the release. No separate tag push is needed.
1. Approve the `publish` environment deployments when prompted. The workflow checks the tag against the manifest, runs the tests, packages once, publishes to Marketplace and then Open VSX, and attaches the same VSIX to the release.
1. Verify both registry listings and the attached VSIX. After the first successful OIDC release, retire any old publishing tokens that are no longer needed.

If a publish step fails, **Re-run failed jobs** to resume without repeating a successful publication. **Run workflow** in Actions is also a live publish, not a dry run. It accepts a pre-release option and does not attach a release asset.

## Trusted Publishing settings

Use the same identity in [Marketplace publisher management](https://marketplace.visualstudio.com/manage) under **Trusted Publishing** and [Open VSX](https://open-vsx.org/) under **Settings > Trusted Publishers**:

| Field | Value |
| --- | --- |
| Repository owner | `alvinashcraft` |
| Repository | `live-blog-writer` |
| Workflow filename | `publish.yml` |
| GitHub environment | `publish` |

Keep required reviewers on the [GitHub environment](https://github.com/alvinashcraft/live-blog-writer/settings/environments). Update both policies if the workflow or environment is renamed. Only the two publishing jobs can request OIDC tokens, and only the release attachment job can write repository contents.
