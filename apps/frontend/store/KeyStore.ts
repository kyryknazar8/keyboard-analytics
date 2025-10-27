import { makeAutoObservable, runInAction } from "mobx";
import { io, Socket } from "socket.io-client";

class KeyStore {
  stats: any[] = [];
  socket: Socket | null = null;
  isConnected = false;

  constructor() {
    makeAutoObservable(this);
  }

  setInitialStats(stats: any[]) {
    runInAction(() => {
      this.stats = stats;
    });
  }

  connect() {
    if (this.isConnected) return; 

    this.socket = io("http://localhost:3001");
    this.isConnected = true;

    this.socket.on("connect", () => {
      console.log("Connected to WebSocket");
    });

    this.socket.on("statsUpdate", (data) => {
      runInAction(() => {
        this.stats = data;
      });
    });

    this.socket.on("disconnect", () => {
      console.log("Disconnected from WebSocket");
      this.isConnected = false;
    });
  }

  sendKeyPress(key: string) {
    if (this.socket && this.isConnected) {
      console.log("Sending clicks:", key);
      this.socket.emit("keyPressed", { key });
    }
  }

  clearStats() {
    fetch("http://localhost:3001/keys/clear", { method: "DELETE" })
      .then(() => this.stats = [])
      .catch(console.error);
  }
}

export const keyStore = new KeyStore();
