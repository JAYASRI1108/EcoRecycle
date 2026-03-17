const http = require("http");
const fs = require("fs");
const path = require("path");
const { randomBytes } = require("crypto");

const PORT = Number(process.env.PORT) || 4503;
const DB_PATH = path.join(__dirname, "db.json");

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

function sendText(res, statusCode, message) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(message);
}

function readDb() {
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function writeDb(db) {
  fs.writeFileSync(DB_PATH, `${JSON.stringify(db, null, 2)}\n`, "utf8");
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(error);
      }
    });

    req.on("error", reject);
  });
}

function createId() {
  return randomBytes(2).toString("hex");
}

function getRouteParts(url) {
  const pathname = new URL(url, `http://localhost:${PORT}`).pathname;
  return pathname.split("/").filter(Boolean);
}

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    sendText(res, 400, "Bad Request");
    return;
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  const [collectionName, itemId] = getRouteParts(req.url);
  const db = readDb();

  if (!collectionName) {
    sendJson(res, 200, db);
    return;
  }

  const collection = db[collectionName];
  if (!Array.isArray(collection)) {
    sendJson(res, 404, { error: `Collection '${collectionName}' not found` });
    return;
  }

  try {
    if (req.method === "GET" && !itemId) {
      sendJson(res, 200, collection);
      return;
    }

    if (req.method === "GET" && itemId) {
      const item = collection.find((entry) => String(entry.id) === itemId);
      if (!item) {
        sendJson(res, 404, { error: "Item not found" });
        return;
      }
      sendJson(res, 200, item);
      return;
    }

    if (req.method === "POST" && !itemId) {
      const body = await parseBody(req);
      const newItem = {
        id: body.id || createId(),
        ...body,
      };
      collection.push(newItem);
      writeDb(db);
      sendJson(res, 201, newItem);
      return;
    }

    if (req.method === "PATCH" && itemId) {
      const index = collection.findIndex((entry) => String(entry.id) === itemId);
      if (index === -1) {
        sendJson(res, 404, { error: "Item not found" });
        return;
      }

      const body = await parseBody(req);
      collection[index] = {
        ...collection[index],
        ...body,
        id: collection[index].id,
      };
      writeDb(db);
      sendJson(res, 200, collection[index]);
      return;
    }

    if (req.method === "DELETE" && itemId) {
      const index = collection.findIndex((entry) => String(entry.id) === itemId);
      if (index === -1) {
        sendJson(res, 404, { error: "Item not found" });
        return;
      }

      const [deletedItem] = collection.splice(index, 1);
      writeDb(db);
      sendJson(res, 200, deletedItem);
      return;
    }

    sendText(res, 405, "Method Not Allowed");
  } catch (error) {
    sendJson(res, 400, { error: "Invalid JSON request body" });
  }
});

server.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
