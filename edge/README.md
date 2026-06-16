# Edge Inference Service

C++ runtime for real-time video inference on edge AI accelerators.

## Architecture

- **Input**: RTSP/MJPEG streams from CCTV cameras
- **Processing**: YOLOv8/v10 for detection, tracker for multi-object tracking
- **Output**: JSON events (detections, counts, queues) sent to cloud via gRPC/REST
- **Target Hardware**: NVIDIA Jetson, Intel Movidius, Google Coral TPU

## Build

```bash
mkdir build && cd build
cmake .. -DACCEL_TYPE=JETSON  # or MOVIDIUS, CORAL
make -j$(nproc)
```

## Run

```bash
./edge_service --config config.yaml --camera-url rtsp://10.0.1.100:554/stream
```

## Dependencies

- OpenCV 4.8+
- ONNX Runtime or TensorRT
- gRPC / Protocol Buffers
- CMake 3.16+
