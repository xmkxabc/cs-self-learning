# GPU MODE Lectures (CUDA / Triton / Kernel Optimization)

## Descriptions

- Offered by: GPU MODE Open-Source Community (formerly CUDA MODE)
- Prerequisites: C/C++ or Python/PyTorch basics, introductory computer architecture & parallel computing
- Programming Languages: CUDA C++ / Triton / Python / PyTorch
- Difficulty: 🌟🌟🌟🌟🌟
- Class Hour: Modular (60+ in-depth lectures, pick by topic)
- Last Verified: 2026
- Status: Actively Updated (2024–2026)
- Openness: Fully Open (YouTube Lectures + GitHub Code/Slides + Community Challenges)

**GPU MODE** is the premier community-driven lecture series and engineering group for low-level GPU programming and ML kernel optimization, featuring speakers from the PyTorch core team, NVIDIA, AMD, and leading inference engine maintainers.

Key topics include:

- **GPU Architecture & Memory Hierarchy**: Warps, shared memory bank conflicts, occupancy, Tensor Cores, and modern H100/B200 accelerators;
- **Writing & Profiling Custom Kernels**: Nsight Compute / PyTorch Profiler workflows, CUDA C++, Triton, GEMM tuning, and **FlashAttention**;
- **Modern ML Compiler & Quantization Stacks**: Kernel fusion, `torch.compile` / Inductor internals, FP8/INT4 quantization, and collective communication kernels.

**Self-Study Advice**: Pair with *Programming Massively Parallel Processors (PMPP)* and [Stanford CS149](../并行与分布式系统/CS149.md), benchmarking the code in the official repository directly on a GPU.

## Course Resources

- Official GitHub Repository (Slides & Kernel Code): <https://github.com/gpu-mode/lectures>
- Recordings: Official **GPU MODE** YouTube channel (linked in the GitHub repository)
