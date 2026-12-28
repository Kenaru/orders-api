const http = require("http");
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  if (req.url === "/orders") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.end(JSON.stringify([
      { id: 1, status: "pending" },
      { id: 2, status: "shipped" }
    ]));
    return;
  }
  if (req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.end(JSON.stringify({
      status: "ok",
      service: "orders-api"
    }));
    return;
  }
  res.writeHead(200, {
    "Content-Type": "application/json"
  });
  res.end(JSON.stringify({
    service: "orders-api",
    description: "Api de gestion des commandes",
    message: "Service created from Backstage Golden Path"
  }));
});
server.listen(PORT, "0.0.0.0", () => {
  console.log(
    `orders-api is listening on port ${PORT}`
  );
});
