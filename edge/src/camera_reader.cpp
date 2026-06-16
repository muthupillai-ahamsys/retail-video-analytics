#include "camera_reader.h"
#include <iostream>

CameraReader::CameraReader(const std::string& rtsp_url) : is_open_(false) {
    cap_.open(rtsp_url);
    if (!cap_.isOpened()) {
        throw std::runtime_error("Failed to open camera: " + rtsp_url);
    }
    is_open_ = true;
    std::cout << "[CameraReader] Connected to " << rtsp_url << "\n";
}

CameraReader::~CameraReader() {
    release();
}

bool CameraReader::readFrame(cv::Mat& frame) {
    if (!is_open_) return false;
    return cap_.read(frame);
}

void CameraReader::release() {
    if (is_open_) {
        cap_.release();
        is_open_ = false;
    }
}
