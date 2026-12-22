<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
  <img src="assets/logo.svg" width="200" alt="EpiAware ecosystem logo">
</picture>

# EpiAware

A composable Julia ecosystem for infectious disease modelling.

## Why

Infectious disease models that integrate multiple data sources provide better evidence for outbreak response than chains of separate models, but building them is slow and requires expertise across domains.
Composable modelling, where validated components combine into joint models that properly propagate uncertainty, addresses this but requires an ecosystem of reusable infectious disease model components.
We believe Julia is the best language for this ecosystem due to its type system, multiple dispatch, automatic differentiation support, and existing scientific computing infrastructure ([SciML](https://sciml.ai), [Turing.jl](https://turinglang.org), [Distributions.jl](https://github.com/JuliaStats/Distributions.jl)), which provide the foundations composable modelling needs.

## Background

In R, we have built the [epinowcast](https://github.com/epinowcast) ecosystem (packages, community forum, seminar series) and developed several other widely used packages including [EpiNow2](https://github.com/epiforecasts/EpiNow2) and [scoringutils](https://github.com/epiforecasts/scoringutils).
These are used by infectious disease academics and public health departments internationally.
We want to create something equivalent in Julia: a domain-focused ecosystem in the mould of [SciML](https://sciml.ai) or [Turing.jl](https://turinglang.org), with the community infrastructure of [rOpenSci](https://ropensci.org) and the domain specificity of [SpeedyWeather.jl](https://github.com/SpeedyWeather/SpeedyWeather.jl).

## Packages

The ecosystem is a set of [small, composable packages](https://epiaware.org) that combine into infectious disease models: each does one thing and combines with the others, and most extend [Distributions.jl](https://github.com/JuliaStats/Distributions.jl) so they share a common interface and compose cleanly.
Package documentation is collected on the [ecosystem site](https://epiaware.org), its [unified docs browser](https://epiaware.org/docs.html), and the [packages page](https://epiaware.org/packages/).
Packages are grouped by how much support they get, as set out in our [governance](https://github.com/EpiAware/.github/blob/main/GOVERNANCE.md#tiers).
*Supported* packages are *stable* (1.0 or later), *maturing* (the API is settling on a 0.x version) or *tooling* (the shared kit and automatic differentiation tools the others build on).
*Experimental* packages are new or still changing, so expect changes.
Each repository's `epiaware-stable`, `epiaware-maturing`, `epiaware-tooling` or `epiaware-experimental` topic decides its section, and the tables update each week.
The [packages page](https://epiaware.org/packages/) shows the latest release of each.

### Impact

<!-- impact:start (refreshed weekly by .github/workflows/profile-impact.yml from epiaware.org; do not edit by hand) -->
**33** GitHub stars · **591** Julia installs · **59** releases · **2** packages depend on ours · **9** people opened issues or pull requests

<sub>Across the 15 packages on the [packages page](https://epiaware.org/packages/). Installs are unique users of the Julia package server, leaving out CI. Updated 20 Dec 2026 from GitHub, the Julia package server and the General registry.</sub>
<!-- impact:end -->

<!-- packages:start (rebuilt weekly by .github/workflows/profile-packages.yml from repository topics; do not edit by hand) -->

### Supported

#### Stable

| | Package | What it does | ★ | Installs | Links |
|---|---|---|--:|--:|---|
| <img src="https://raw.githubusercontent.com/EpiAware/ScoringRules.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ScoringRules.jl](https://github.com/EpiAware/ScoringRules.jl) | Proper scoring rules for probabilistic forecasts | 2 | 8 | [Source](https://github.com/EpiAware/ScoringRules.jl) |

#### Maturing

| | Package | What it does | ★ | Installs | Links |
|---|---|---|--:|--:|---|
| <img src="https://raw.githubusercontent.com/EpiAware/CensoredDistributions.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [CensoredDistributions.jl](https://censoreddistributions.epiaware.org/dev/) | Account for primary event censoring, interval censoring and truncation when fitting epidemiological delay distributions. | 16 | 221 | [Docs](https://censoreddistributions.epiaware.org/dev/) · [Source](https://github.com/EpiAware/CensoredDistributions.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/ComposableRecurrences.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ComposableRecurrences.jl](https://composablerecurrences.epiaware.org/dev/) | Write renewal, autoregressive and delay steps as composable, differentiable recurrences and convolutions. | 1 | 10 | [Docs](https://composablerecurrences.epiaware.org/dev/) · [Source](https://github.com/EpiAware/ComposableRecurrences.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/ComposableTuringIDModels.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ComposableTuringIDModels.jl](https://composableturingidmodels.epiaware.org/dev/) | Build infectious disease models in Turing.jl from interchangeable infection, latent and observation components. | 4 | 13 | [Docs](https://composableturingidmodels.epiaware.org/dev/) · [Source](https://github.com/EpiAware/ComposableTuringIDModels.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/ComposedDistributions.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ComposedDistributions.jl](https://composeddistributions.epiaware.org/dev/) | Compose distributions in sequence, in parallel or as competing risks into one distribution of a case's history. | 1 | 21 | [Docs](https://composeddistributions.epiaware.org/dev/) · [Source](https://github.com/EpiAware/ComposedDistributions.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/ConvolvedDistributions.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ConvolvedDistributions.jl](https://convolveddistributions.epiaware.org/dev/) | Get the distribution of a sum of independent delays from any Distributions.jl distributions. | 1 | 91 | [Docs](https://convolveddistributions.epiaware.org/dev/) · [Source](https://github.com/EpiAware/ConvolvedDistributions.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/ModifiedDistributions.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ModifiedDistributions.jl](https://modifieddistributions.epiaware.org/dev/) | Rescale, weight, thin or transform a distribution while it keeps the full Distributions.jl interface. | – | 7 | [Docs](https://modifieddistributions.epiaware.org/dev/) · [Source](https://github.com/EpiAware/ModifiedDistributions.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/ReparameterisedDistributions.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ReparameterisedDistributions.jl](https://reparameteriseddistributions.epiaware.org/dev/) | Specify a distribution by the parameters you know, such as a mean and standard deviation. | 4 | 8 | [Docs](https://reparameteriseddistributions.epiaware.org/dev/) · [Source](https://github.com/EpiAware/ReparameterisedDistributions.jl) |

#### Tooling

| | Package | What it does | ★ | Installs | Links |
|---|---|---|--:|--:|---|
| <img src="https://raw.githubusercontent.com/EpiAware/EpiAwareADTools.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [EpiAwareADTools.jl](https://epiawareadtools.epiaware.org/dev/) | Make densities, CDFs and quantiles differentiable under ForwardDiff, ReverseDiff, Mooncake and Enzyme. | 1 | 112 | [Docs](https://epiawareadtools.epiaware.org/dev/) · [Source](https://github.com/EpiAware/EpiAwareADTools.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/EpiAwarePackageTools.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [EpiAwarePackageTools.jl](https://epiawarepackagetools.epiaware.org/dev/) | Adopt and keep in step the shared CI, documentation, quality and AD checks across packages. | 2 | 85 | [Docs](https://epiawarepackagetools.epiaware.org/dev/) · [Source](https://github.com/EpiAware/EpiAwarePackageTools.jl) |

### Experimental

| | Package | What it does | ★ | Installs | Links |
|---|---|---|--:|--:|---|
| <img src="https://raw.githubusercontent.com/EpiAware/ComposableTimeSeries.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [ComposableTimeSeries.jl](https://github.com/EpiAware/ComposableTimeSeries.jl) | Combine autoregressive, moving average, trend and seasonal blocks into time series models such as ARIMA. | – | – | [Source](https://github.com/EpiAware/ComposableTimeSeries.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/DistributionsInference.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [DistributionsInference.jl](https://distributionsinference.epiaware.org/dev/) | Fit any distribution or event tree with Turing, Wren or Optim from the same code. | – | 12 | [Docs](https://distributionsinference.epiaware.org/dev/) · [Source](https://github.com/EpiAware/DistributionsInference.jl) |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/EpiAware/GenerationTime.jl/main/docs/src/assets/logo-dark.svg"><img src="https://raw.githubusercontent.com/EpiAware/GenerationTime.jl/main/docs/src/assets/logo.svg" width="28" alt=""></picture> | [GenerationTime.jl](https://github.com/EpiAware/GenerationTime.jl) | Build generation time and serial interval distributions for infectious disease models from Distributions.jl objects. | – | – | [Source](https://github.com/EpiAware/GenerationTime.jl) |
| <img src="https://raw.githubusercontent.com/EpiAware/LoweredDistributions.jl/main/docs/src/assets/logo.svg" width="28" alt=""> | [LoweredDistributions.jl](https://lowereddistributions.epiaware.org/dev/) | Turn a distribution or event tree into a phase-type chain or Markov chain for dynamical models. | 1 | 3 | [Docs](https://lowereddistributions.epiaware.org/dev/) · [Source](https://github.com/EpiAware/LoweredDistributions.jl) |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/EpiAware/ReproductionNumber.jl/main/docs/src/assets/logo-dark.svg"><img src="https://raw.githubusercontent.com/EpiAware/ReproductionNumber.jl/main/docs/src/assets/logo.svg" width="28" alt=""></picture> | [ReproductionNumber.jl](https://github.com/EpiAware/ReproductionNumber.jl) | Get reproduction numbers from growth rates, incidence and offspring data through one function. | – | – | [Source](https://github.com/EpiAware/ReproductionNumber.jl) |

<!-- packages:end -->

### Proposals

New projects start as [project proposals](https://github.com/EpiAware/ProjectProposals) before they become scaffold repositories.
If you have an idea for a composable modelling component that does not exist yet, add a proposal there.

### Papers

| Repo | Description |
|---|---|
| [ComposableProbabilisticIDModels](https://github.com/EpiAware/ComposableProbabilisticIDModels) | The case for composable probabilistic infectious disease models |
| [JuliaForIDM](https://github.com/EpiAware/JuliaForIDM) | Julia for applied infectious disease modelling |

## Contributing

We are at an early stage and actively looking for collaborators.
If you are interested in composable modelling, infectious disease epidemiology, or Julia ecosystem development, please open an issue or get in touch.
How we work: our [governance](https://github.com/EpiAware/.github/blob/main/GOVERNANCE.md), [contributing guide](https://github.com/EpiAware/.github/blob/main/CONTRIBUTING.md) and [use of AI tools](https://github.com/EpiAware/.github/blob/main/CONTRIBUTING.md#use-of-ai-tools) policy.
