# Publication topic maintenance

Editorial tags were reviewed on 2026-11-23 against the linked abstracts.
This record is excluded from Jekyll output by the existing docs exclusion.
Filter topics group related work. The pills describe each paper's actual task
or learning objective rather than repeating the broad filter names.
Preprint keywords remain in _data/preprints.yml. Citation metadata, destinations,
author order, acceptance status, and publication counts are unchanged.

## Main corrections

| Work | Displayed keywords (English) | Abstract source and decision |
| --- | --- | --- |
| When AUC Meets Generative Reconstruction | Visual Representation Learning, AUC Optimization | https://arxiv.org/abs/2611.22094. Balanced refers to discriminative ability versus fine-detail perception, not class-frequency imbalance. Generative reconstruction trains a visual representation, not a generative-safety method. |
| Guiding Diffusion-based Reconstruction | Visual Representation Learning, Contrastive Learning | https://openaccess.thecvf.com/content/CVPR2026/html/Han_Guiding_Diffusion-based_Reconstruction_with_Contrastive_Signals_for_Balanced_Visual_Representation_CVPR_2026_paper.html. Do not infer class imbalance from balanced visual abilities. |
| BiLT | Fine-grained Classification | https://ojs.aaai.org/index.php/AAAI/article/view/34112. Multi-granularity classification is not AUC optimization. |
| DirMixE | Long-tailed Recognition, Label Shift | https://proceedings.mlr.press/v235/yang24af.html. Unknown test-label distributions are central. No AUC objective. |
| CPE | Recommender Systems | https://github.com/statusrank/CPE, https://doi.org/10.1145/3343031.3350915. Sparse user preferences belong under recommendation. The publisher page was blocked during this pass. |
| ReconBoost | Multimodal Learning, Boosting | https://proceedings.mlr.press/v235/hua24a.html. Modality competition is distinct from class imbalance. |
| OpenworldAUC | Prompt Tuning, Open-world Recognition, AUC Optimization | https://proceedings.mlr.press/v267/hua25d.html. Both the VLM adaptation task and AUC metric are substantive. |
| AUCSeg | Long-tailed Segmentation, AUC Optimization | https://proceedings.neurips.cc/paper_files/paper/2024/hash/e574db41163e700545ff4114f96b3d7a-Abstract-Conference.html |
| UtilityBench | LLM Benchmarks, LLM Abstention | https://arxiv.org/abs/2610.25924. Keep the visible established terms. The utility curve does not make this a general ROC-AUC optimization paper. |
| Compare to Correct | LLM Reasoning, Test-time Scaling, Self-Consistency | https://arxiv.org/abs/2610.18583. Pairwise answer comparisons are not an AUC-optimization objective. |

## Other catalog papers

| Work | Displayed keywords (English) | Abstract source |
| --- | --- | --- |
| Pairwise AUC Optimization Needs Corrective Power | AUC Optimization, Stochastic Optimization | https://arxiv.org/abs/2610.21743 |
| Closing the Approximation Gap of Partial AUC Optimization | Partial AUC Optimization, Minimax Optimization | https://arxiv.org/abs/2512.01213 |
| BlackMirror | Backdoor Detection, Text-to-Image Generation | https://openaccess.thecvf.com/content/CVPR2026/papers/Li_BlackMirror_Black-Box_Backdoor_Detection_for_Text-to-Image_Models_via_Instruction-Response_Deviation_CVPR_2026_paper.pdf |
| LightFair | Bias Mitigation, Text-to-Image Generation | https://proceedings.neurips.cc/paper_files/paper/2025/hash/20bd42d82998bc61732c00452228e814-Abstract-Conference.html |
| Co-Erasing | Concept Erasure, Text-to-Image Generation | https://proceedings.mlr.press/v267/li25de.html |
| MixBridge | Backdoor Attacks, Diffusion Models | https://proceedings.mlr.press/v267/qin25i.html |
| Revisiting AUC-Oriented Adversarial Training | AUC Optimization, Adversarial Training | https://pubmed.ncbi.nlm.nih.gov/37561614/ (author abstract indexed from the journal) |
| AUC-Oriented Domain Adaptation | AUC Optimization, Domain Adaptation | https://pubmed.ncbi.nlm.nih.gov/37561615/ (author abstract indexed from the journal) |
| Asymptotically Unbiased Instance-wise Regularized Partial AUC | Partial AUC Optimization | https://proceedings.neurips.cc/paper_files/paper/2022/hash/fc9f83d9925e6885e8f1ae1e17b3c44b-Abstract-Conference.html |
| Optimizing Two-way Partial AUC | Partial AUC Optimization | https://arxiv.org/abs/2206.11655 |
| AdAUC | AUC Optimization, Adversarial Training | https://proceedings.mlr.press/v162/hou22b.html |
| Learning with Multiclass AUC | AUC Optimization, Imbalanced Learning | https://arxiv.org/abs/2107.13171 |

## Highlight papers

| Work | Displayed keywords (English) | Abstract source |
| --- | --- | --- |
| Towards Size-invariant Salient Object Detection | Salient Object Detection | https://arxiv.org/abs/2509.15573 |
| AUCPro | AUC Optimization, Certified Robustness | https://pubmed.ncbi.nlm.nih.gov/40031668/ (author abstract indexed from the journal) |
| Improved Diversity-Promoting Collaborative Metric Learning | Recommender Systems, Metric Learning, Partial AUC Optimization | https://arxiv.org/abs/2409.01012. The journal extension explicitly studies negative sampling through partial AUC. |
| Rethinking Collaborative Metric Learning | Recommender Systems, Metric Learning | https://arxiv.org/abs/2206.11549 |
| The Minority Matters | Recommender Systems, Metric Learning | https://proceedings.neurips.cc/paper_files/paper/2022/hash/109cf25cbc36037deecdbeabfa199956-Abstract-Conference.html |
| GoodDiffusion | Model Copyright Protection, Diffusion Models | https://proceedings.mlr.press/v306/qin26k.html. The goal is proactive use authorization, not post-hoc watermarking. |
| When All We Need is a Piece of the Pie | Partial AUC Optimization | https://proceedings.mlr.press/v139/yang21k.html |
| Size-invariance Matters | Salient Object Detection | https://proceedings.mlr.press/v235/li24bx.html |

These are editorial homepage terms, not replacements for the source's author
keywords. Searchability was assessed through primary abstracts, not a direct
Google Scholar indexing check.
