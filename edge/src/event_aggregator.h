#pragma once

#include <vector>
#include <string>
#include "inference_engine.h"

struct Event {
    long timestamp_ms;
    std::string event_type;  // "detection", "queue_alert", "occupancy"
    std::vector<Detection> detections;
    int occupancy_count;
    float queue_length;
    std::string store_id;
    std::string camera_id;
};

class EventAggregator {
public:
    EventAggregator();
    std::vector<Event> process(const std::vector<Detection>& detections, int frame_count);

private:
    int frame_count_;
    int person_count_;
};
