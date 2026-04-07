const amqp = require("amqplib");

async function main() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "direct_logs";
  const args = process.argv.slice(2);
  const msg = args.slice(1).join("") || "Hello World";

  const severity = args.length > 1 ? args[0] : "info";

  await channel.assertExchange("direct_logs", "direct", {
    durable: false,
  });

  channel.publish(exchange, severity, Buffer.from(msg));
  console.log(" [x] Sent %s: '%s'", severity, msg);

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

main();
