<!-- @reference @auaust/engrenage/metalbrain/skills/walking/stops.md -->

# Walk stops and restarts

`§…` names the walking skill's sections.

- Stopping with leaves not committed: stop by `worktree-dispatch.md` › Stopping, on the hold branches §Holding a leaf names.
- Starting a walk, before the first dispatch: list the `worker/issue-*`, `debugger/issue-*` and `merger/review-*` branches, the git worktrees other than the main checkout, and a leaf's work in the main checkout: commits and uncommitted changes a stop record ties to a leaf. Hold such main-checkout work by `worktree-dispatch.md` › Holding work, steps 1–2, on the hold branches §Holding a leaf names. Handle a branch for an issue `walk check` reports ready, a review branch, and the work just held as held leaves: report each by `worktree-dispatch.md` › Holding work, step 3, and wait as §Holding a leaf states. Report each worktree holding commits or changes beyond the walked branch with its path, as held work, and leave it in place.
- Linked checkouts: `cross-repository.md` › Walk start extends the walk-start step, and › Holding and dropping covers holding a foreign leaf.

<!-- @end -->
