# SAIR visualization

The owner supplied SIAR.zip and requested a project cover matching the Winter Lakehouse palette. Its README identifies the project as Smart Adaptive Inference Routing (SAIR).

The visualization is based on the README, FastAPI coordinator, router, complexity classifier, worker monitor, and model-worker source. These describe image-feature extraction, a Redis cache lookup, logistic-regression complexity estimation, and worker scoring based on capability, CPU load, latency, queue state, and client preference.

The three worker tiers use MobileNetV2, ResNet50, and EfficientNet-B4. Redis provides cached predictions and MongoDB records request telemetry. The worker monitor supplies health and resource state.

The cover and architecture diagram are authored as editable SVG in scripts/sair-visuals.mjs. Their metadata is in content/sair-media.json. They use #1C5D63, #4B9AA0, #788585, #D0D7D9 and #FFFFFF. They are architecture visualizations rather than application screenshots.

The archive was inspected without executing the project. README example responses and its model latency/accuracy table are not used as measured experimental results. No raw archive, credentials, model files or image dataset are published with the website.

The Distributed & Adaptive AI research section has a dedicated cover variant and source-aligned copy. It describes SAIR’s complexity-aware worker selection, caching and telemetry, with related edge–cloud work identified separately. The homepage research card and Research page use the new research covers.
