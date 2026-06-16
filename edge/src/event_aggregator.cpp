#include "event_aggregator.h"
#include <chrono>
#include <iostream>

EventAggregator::EventAggregator() : frame_count_(0), person_count_(0) {}

std::vector<Event> EventAggregator::process(const std::vector<Detection>& detections, int frame_count) {
    std::vector<Event> events;

    // Count people (person class_id = 0 in COCO)
    int current_count = 0;
    for (const auto& det : detections) {
        if (det.class_id == 0) {
            current_count++;
        }
    }

    // Create occupancy event every 30 frames
    if (frame_count % 30 == 0) {
        Event occupancy_event;
        occupancy_event.timestamp_ms = std::chrono::system_clock::now().time_since_epoch().count() / 1000000;
        occupancy_event.event_type = "occupancy";
        occupancy_event.occupancy_count = current_count;
        occupancy_event.store_id = "store_001";
        occupancy_event.camera_id = "cam_001";
        events.push_back(occupancy_event);
    }

    person_count_ = current_count;
    return events;
}
