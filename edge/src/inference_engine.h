#pragma once

#include <opencv2/opencv.hpp>
#include <vector>
#include <string>
#include <memory>

struct Detection {
    float x, y, w, h;
    float confidence;
    int class_id;
    std::string class_name;
};

class InferenceEngine {
public:
    InferenceEngine();
    ~InferenceEngine();

    void loadModel(const std::string& model_path);
    std::vector<Detection> infer(const cv::Mat& frame);

private:
    // TODO: Add ONNX Runtime or TensorRT session management
    bool model_loaded_;
};
