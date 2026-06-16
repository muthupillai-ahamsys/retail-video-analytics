#include "cloud_client.h"
#include <iostream>
#include <nlohmann/json.hpp>

using json = nlohmann::json;

CloudClient::CloudClient(const std::string& server_address) : server_address_(server_address) {
    std::cout << "[CloudClient] Connected to cloud: " << server_address << "\n";
    // TODO: Initialize gRPC channel and stub
}

CloudClient::~CloudClient() {}

void CloudClient::sendEvent(const Event& event) {
    json event_json;
    event_json["timestamp_ms"] = event.timestamp_ms;
    event_json["event_type"] = event.event_type;
    event_json["occupancy_count"] = event.occupancy_count;
    event_json["queue_length"] = event.queue_length;
    event_json["store_id"] = event.store_id;
    event_json["camera_id"] = event.camera_id;

    // TODO: Send event via gRPC to cloud
    std::cout << "[CloudClient] Sending event: " << event_json.dump() << "\n";
}
