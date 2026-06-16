import { Kafka, Consumer } from "kafkajs";
import { logger } from "../utils/logger";
import { processEdgeEvent } from "./event-processor";

const kafka = new Kafka({
  clientId: "cloud-analytics",
  brokers: (process.env.KAFKA_BROKERS || "localhost:9092").split(","),
});

let consumer: Consumer;

export async function initializeKafka() {
  consumer = kafka.consumer({ groupId: "cloud-analytics-group" });
  await consumer.connect();
  await consumer.subscribe({ topic: "edge-events" });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      try {
        const event = JSON.parse(message.value?.toString() || "{}");
        logger.debug(`Received event from Kafka: ${JSON.stringify(event)}`);
        await processEdgeEvent(event);
      } catch (err) {
        logger.error(`Error processing Kafka message:`, err);
      }
    },
  });
}

export async function closeKafka() {
  if (consumer) {
    await consumer.disconnect();
  }
}
