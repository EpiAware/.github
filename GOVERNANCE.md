# Governance

How packages and people join EpiAware, and how trust works.
It follows [EpiAware/ProjectProposals#12](https://github.com/EpiAware/ProjectProposals/issues/12).

## Joining

New packages and skills join through [project proposals](https://github.com/EpiAware/ProjectProposals).

1. Open an issue there with what it is, who maintains it, which packages it builds on, and its tier.
2. It is accepted when two org members sign off on the issue, or one if the org has fewer than three members, and it gets the `accepted` label.
3. It then joins as experimental and is set up from the [kit](https://github.com/EpiAware/EpiAwarePackageTools.jl).

## Tiers

There are three tiers: supported, experimental and one-off (see [ProjectProposals#10](https://github.com/EpiAware/ProjectProposals/issues/10)).
One-offs live with their authors.
On the [organisation profile](https://github.com/EpiAware), supported packages are split into stable, maturing and tooling.
A package moves up a tier by sign-off on an issue against this checklist:

- the kit template is up to date;
- the docs build;
- all automatic differentiation backends pass, where relevant;
- two maintainers are named;
- there is at least one tagged release.

A package that loses maintainers goes back down the same checklist, to experimental or out of the org.
Each package's current tier is recorded in [`packages/ecosystem.yml`](https://github.com/EpiAware/epiaware.github.io/blob/main/packages/ecosystem.yml) on the site.

## Membership and trust

Membership is proposed on an issue and agreed by the existing owners.
Members are people with a track record on issues and reviews here, not accounts we only know from code.
Owners stay few.
Members get write access per repository, not across the org.
Membership gives no rights over packages you do not maintain; there you are a contributor (see [Trust and enforcement](CONTRIBUTING.md#trust-and-enforcement)).
Two-factor authentication is required.
Bot and agent accounts are never members.
They act through GitHub Apps or tokens scoped to named repositories, and each names the person responsible.
Owners may remove access from any account, including bots, that breaks the [contributing guide](CONTRIBUTING.md) or its [use of AI tools](CONTRIBUTING.md#use-of-ai-tools) policy.
