cmake_minimum_required(VERSION 3.16)
project(retail-video-edge-service)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Accelerator type: JETSON, MOVIDIUS, CORAL
set(ACCEL_TYPE "JETSON" CACHE STRING "Target accelerator")

# Find packages
find_package(OpenCV 4.8 REQUIRED)
find_package(Threads REQUIRED)

# Platform-specific configuration
if(ACCEL_TYPE STREQUAL "JETSON")
  set(TENSORRT_PATH /usr/local/tensorrt)
  find_library(TENSORRT_LIBS nvinfer PATHS ${TENSORRT_PATH}/lib)
  add_compile_definitions(TARGET_JETSON=1)
elseif(ACCEL_TYPE STREQUAL "CORAL")
  find_package(PkgConfig REQUIRED)
  pkg_check_modules(CORAL edgetpu)
  add_compile_definitions(TARGET_CORAL=1)
endif()

# ONNX Runtime
find_package(ONNX_RUNTIME REQUIRED)

# gRPC
find_package(gRPC CONFIG REQUIRED)

# Source files
set(SOURCES
    src/main.cpp
    src/camera_reader.cpp
    src/inference_engine.cpp
    src/event_aggregator.cpp
    src/cloud_client.cpp
)

# Create executable
add_executable(edge_service ${SOURCES})

target_link_libraries(edge_service
    ${OpenCV_LIBS}
    ${ONNX_RUNTIME_LIBS}
    gRPC::grpc++_reflection
    gRPC::grpc++
    Threads::Threads
)

if(ACCEL_TYPE STREQUAL "JETSON")
  target_link_libraries(edge_service ${TENSORRT_LIBS})
endif()
