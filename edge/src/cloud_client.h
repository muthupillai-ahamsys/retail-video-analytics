#pragma once

#include <string>
#include <memory>
#include "event_aggregator.h"

class CloudClient {
public:
    explicit CloudClient(const std::string& server_address);
    ~CloudClient();

    void sendEvent(const Event& event);

private:
    std::string server_address_;
    // TODO: Add gRPC stub for cloud communication
};
