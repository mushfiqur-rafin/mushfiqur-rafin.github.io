# Object-tracking imagery

The owner supplied three tracking-output videos for the Faster R-CNN + DeepSORT project. They were inspected with Video Understanding, and a frame at 00:10 was selected from each.

| Source file | Duration | Frame dimensions | Encoded frame rate |
| --- | --- | --- | --- |
| tracked_output (2) (1).mp4 | 50 seconds | 960 × 540 | 30 fps |
| tracked_output (3).mp4 | 15 seconds | 960 × 540 | 30 fps |
| MOT16_updated_tracking_result (1).mp4 | 20 seconds | 1920 × 1080 | 25 fps |

The MOT16-labeled frame is the gallery cover and detail-page lead image. The other two frames appear in Results & Evaluation. Filenames alone do not establish a specific benchmark sequence or evaluation protocol.

Frames preserve the recorded detection boxes, tracking IDs, and counters. No generated boxes, recoloring, or scene cropping was applied. WebP exports provide a full-resolution cover, a smaller card version, and two additional examples. Metadata and captions are in content/tracking-media.json.

The encoded video frame rates describe the supplied media, not measured model-inference throughput. These images are qualitative output examples; no tracking-accuracy or inference-speed benchmark is inferred from them.

Original video files are not hosted on the website. Selected source PNG frames are saved in the workspace at output/tracking-video-frames/.
