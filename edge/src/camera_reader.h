#pragma once

#include <opencv2/opencv.hpp>
#include <string>

class CameraReader {
public:
    explicit CameraReader(const std::string& rtsp_url);
    ~CameraReader();

    bool readFrame(cv::Mat& frame);
    void release();

private:
    cv::VideoCapture cap_;
    bool is_open_;
};
