import "module-alias/register";
import { createServer } from "http";
import { setupApp } from "@src/appSetup";
import { setupSocket } from "@src/socket";
import { connectDB } from "@database/database";
import path from "path";
import express from "express";

(async () => {
  try {
    // Setup Express app
    const app = setupApp();

    // 🔹 Serve uploaded files (accessible at http://localhost:5000/uploads/...)
 app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

    const httpServer = createServer(app);

    // Setup Socket.IO
    setupSocket(httpServer);

    // Connect to database
    const CONNECTION_URL = process.env.MONGO_URL || "";
    await connectDB(CONNECTION_URL);

    // Start server
    const PORT = process.env.PORT || 5000;
    httpServer.listen(PORT, () => {
      console.log(`Task IO server listening at PORT:${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
  }
})();
