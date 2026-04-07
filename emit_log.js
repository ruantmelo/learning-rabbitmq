const amqp = require("amqplib");

async function main() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "logs";
  await channel.assertExchange(exchange, "fanout", {
    durable: false, // Temporary exchange
  });

  const msg = process.argv.slice(2).join(" ") || "Hello World";

  channel.publish(exchange, "", Buffer.from(msg));
  console.log(" [x] Sent %s", msg);

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

main();
