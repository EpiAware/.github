# Contributing to EpiAware

[![ColPrac: Contributor's Guide on Collaborative Practices for Community Packages](https://img.shields.io/badge/ColPrac-Contributor%27s%20Guide-blueviolet)](https://github.com/SciML/ColPrac)

Thanks for contributing to an EpiAware package.
These guidelines apply across the [EpiAware](https://github.com/EpiAware)
organisation.

## Collaborative practices

We follow the
[ColPrac: Contributor's Guide on Collaborative Practices for Community
Packages](https://github.com/SciML/ColPrac).
Read it before opening an issue or pull request.
Where a package documents its own conventions, those take precedence over
this guide; otherwise ColPrac applies.

Packages are encouraged to display the ColPrac badge in their README:

```markdown
[![ColPrac: Contributor's Guide on Collaborative Practices for Community Packages](https://img.shields.io/badge/ColPrac-Contributor%27s%20Guide-blueviolet)](https://github.com/SciML/ColPrac)
```

## How to contribute

- Agree every change with a maintainer on an issue before you open a pull request.
  If AI tools will write a substantial part of it, say so there (see [Use of AI tools](#use-of-ai-tools)).
- Fork the repository and work on a branch.
- Keep pull requests focused; one logical change per pull request.
- Add or update tests for any behaviour you change.
- Run the package's tests and formatter locally before pushing.
- Reference the issue your pull request closes.

## Use of AI tools

We welcome contributions made with AI support.
A person must read and understand every issue, pull request, review and comment before it is posted.
That person is responsible for it.
Issues written with AI support are welcome.
Start each issue or pull request with a short summary for the people who will read it, written by you or with AI help and edited by you.
Put other AI-written text, such as a full description, logs or analysis, in a clearly labelled dropdown below it (`<details><summary>AI-supported detail</summary>`), and name the AI model used.
Before opening a pull request, agree the change with a maintainer on an issue.
If AI tools will write a substantial part of the change, say so on that issue.
Wait for the maintainer to agree to that use before you open the pull request.
Then name in the pull request description the AI tools and models used, and what they did.
Bot accounts say they are bots and name the person responsible.
A package may set its own policy in its contributing docs.

### Trust and enforcement

AI tools can write text that reads as if a person wrote it, and agents can open issues and pull requests without a person reading them.
We build trust by agreeing changes on issues before any code is written.
A maintainer marks an issue as agreed by adding the `agreed` label.
Make clear which text you wrote and which text an AI tool wrote, in issues as well as pull requests.
Substantial AI-written changes are opt-in: a maintainer agrees to them on the issue first.
Maintainers may close issues and pull requests that do not follow this policy.
Maintainers may block accounts, including bots, that repeatedly ignore this policy or hide that they are automated.
Pull requests from outside the maintainer team are checked automatically, and closed with an explanation if they do not link an agreed issue or leave the AI use section blank.
Only the package's CODEOWNERS and the named service bots (Dependabot and the template-sync bot) are exempt from the automatic check.
Being an org member or owner does not make you a maintainer of every package.
Maintainers are per package, named in its CODEOWNERS.
In a package you do not maintain you are a contributor, and this policy applies in full: agree the change with that package's maintainers on an issue and disclose AI use.
Bots and agents follow the policy of the package they touch.

## Code of Conduct

By participating you agree to abide by our
[Code of Conduct](CODE_OF_CONDUCT.md).

## Reporting security issues

Do not report security vulnerabilities through public issues.
See [SECURITY.md](SECURITY.md) for how to report them privately.

## Questions

For where to ask questions, see [SUPPORT.md](SUPPORT.md).
