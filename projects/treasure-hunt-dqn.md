---
layout: project
title: Treasure Hunt Agent
summary: >
  Treasure Hunt Agent trains a Keras Deep Q-Network to solve an 8×8 grid maze from valid starting cells. For CS 499 Milestone Three, I split the original notebook into five Python modules and replaced uniform replay sampling with an array-backed binary SumTree for O(log N) prioritized experience replay.
permalink: /projects/treasure-hunt-dqn/

course_context: CS 370 → CS 499
enhancement_category: Algorithms & Data Structures
repo_url: https://github.com/Exal-001/treasure-hunt-dqn
repo_label: Exal-001/treasure-hunt-dqn

screenshot_src: /assets/images/treasure-hunt-grid.png
screenshot_width: 1818
screenshot_height: 1642
screenshot_alt: 8x8 maze evaluation and completed path from (0, 0) to (7, 7) from the CS 370 baseline notebook
screenshot_caption: Baseline 8x8 maze layout and greedy solution path captured from the original notebook (ProjectTwo.html).

stack:
  - Python
  - TensorFlow / Keras
  - NumPy
  - Deep Q-Network
  - SumTree PER

prev_project:
  title: Travlr Getaways MEAN Application
  url: /projects/travlr-getaways/
next_project:
  title: Grazioso Salvare Analytics Dashboard
  url: /projects/grazioso-salvare/
---

## From Notebook to Five Modules

The CS 370 baseline (`ProjectTwo.html`, kept in the repository as the reference export) solved the 8×8 maze inside one notebook where grid mechanics, memory replay, Q-network definition, and training loops were mixed across cells. It also sampled transitions uniformly at random, giving routine steps the same replay weight as high-TD-error transitions near walls or the treasure.

For CS 499 Milestone Three, I split the codebase into `environment.py` (`TreasureMaze`), `memory.py` (`SumTree`, `PrioritizedGameExperience`, `UniformGameExperience`), `model.py`, `train.py`, and `main.py`. Keeping `UniformGameExperience` behind the same interface lets training runs compare uniform replay and prioritized replay under identical seeds and hyperparameters.

| Operation | Uniform Replay | Naive Priority Array | `SumTree` PER |
| :--- | :--- | :--- | :--- |
| Insert transition (`remember`) | `O(1)` | `O(1)` | `O(log N)` |
| Update single priority | N/A | `O(1)` write / `O(N)` rebuild | `O(log N)` |
| Root priority sum lookup | N/A | `O(N)` scan | `O(1)` |
| Sample mini-batch (`B` items) | `O(B)` | `O(B · N)` | `O(B log N)` |

## Array-Backed SumTree & IS Weights

`SumTree` stores priorities in a flat `2N - 1` NumPy array with circular buffer writes, so reading the total priority from `tree[0]` takes `O(1)` while leaf updates and stratified prefix-sum sampling take `O(log N)`. Inside `PrioritizedGameExperience`, transitions are weighted by absolute TD error and balanced with importance-sampling weights (`beta` annealed toward `1.0`).

```python
class SumTree:
    """Fixed-capacity array binary tree with 2N - 1 nodes for O(log N) updates."""

    def __init__(self, capacity: int) -> None:
        self.capacity: int = int(capacity)
        self.tree: np.ndarray = np.zeros(2 * self.capacity - 1, dtype=np.float64)
        self.data: List[Optional[Transition]] = [None] * self.capacity
        self.write_index: int = 0
        self.size: int = 0

    def add(self, priority: float, data: Transition) -> int:
        tree_index = self.write_index + self.capacity - 1
        self.data[self.write_index] = data
        self.update(tree_index, priority)
        self.write_index = (self.write_index + 1) % self.capacity
        if self.size < self.capacity:
            self.size += 1
        return tree_index
```

## Input Validation & Verification

`TreasureMaze` checks maze dimensions and valid moves, `SumTree` rejects non-finite or negative priorities and caps buffer growth at `capacity`, and `model.py` validates file paths with `sanitize_file_path()` while enforcing `allow_pickle=False` when loading `.npz` weights.

`main.py --self-test` verifies `SumTree` invariants, priority normalization, and path checks, while `--mode compare` benchmarks uniform replay against `PrioritizedGameExperience` across full-grid win checks (`completion_check`).
