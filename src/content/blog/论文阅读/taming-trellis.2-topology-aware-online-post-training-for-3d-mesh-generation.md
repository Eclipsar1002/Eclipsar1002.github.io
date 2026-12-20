---
title: 'TAMING TRELLIS.2: TOPOLOGY-AWARE ONLINE POST-TRAINING FOR 3D MESH GENERATION'
description: 驯服TRELLIS.2：3D网格生成的拓扑感知在线后培训
pubDate: 2026-12-18T21:34:00+08:00
updatedDate: 2026-12-18T21:34:00+08:00
tags:
  - 3D
  - 论文阅读
attachments:
  - name: 'TAMING TRELLIS.2: TOPOLOGY-AWARE ONLINE POST-TRAINING FOR 3D MESH GENERATION'
    file: /uploads/15884_Taming_TRELLIS_2_Topolog.pdf
---

提出了一种名为TopoFT的拓扑感知微调方法，用于对预训练的3D生成模型进行在线后训练

3D生成的主流做法为先生成一个隐式表示，再解码为真正的网格

TRELLIS.2便是如此，而且表示非常灵活，可以表示任意拓扑的形状

网络拓扑：顶点，边，面，拓扑表示这些网络拓扑之间的结构关系

拓扑规整的网络：

- **流行边**：每条边恰好被两个面共享
- **流形顶点**：一个顶点周围的面应该连成一整片连续的"伞状"表面。
- **没有边界边**：如果一条边只被一个面共享，说明这里有个"开口"，叫**边界边（BND）**。

非流形，开口本身不一定是错的，有些物理本来需要开口或非流形结构，只有在希望得到规整表面拓扑的场景下，才把这些当作需要减少的不规则。

***

### TRELLIS.2的生成流程

1. 预测一个稀疏的空间结构，大致决定哪些空间位置有东西
2. 在这些活跃位置上，用一个条件流模型生成**shape-SLat 特征**
3. 用预训练的解码器（SC-VAE）把 shape-SLat 映射成 O-Voxel，再提取出最终网格。

做了控制变量实验

- 管线 A：只做 O-Voxel 往返网格化；
- 管线 B：再加 SC-VAE 重建；
- 管线 C：再用 Stage-2 生成 shape-SLat；
- 管线 D：完整 TRELLIS.2（加 Stage-1）。

**从 B 到 C，也就是引入 Stage-2 生成的 shape-SLat 时，非流形边、非流形顶点、边界边的比率分别暴涨约 23.8 倍、44.3 倍、12.5 倍**。Stage-1 再加一点，而 O-Voxel 网格化和 SC-VAE 重建贡献很小。
