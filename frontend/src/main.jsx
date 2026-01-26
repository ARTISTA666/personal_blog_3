import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import "./styles.css";

// 配置 QueryClient，启用更长的缓存时间
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 缓存数据5分钟内视为"新鲜"
      staleTime: 1000 * 60 * 5,
      // 缓存保留24小时
      gcTime: 1000 * 60 * 60 * 24,
      // 窗口聚焦时不自动重新获取
      refetchOnWindowFocus: false,
      // 重试1次
      retry: 1,
    },
  },
});

// 持久化缓存到 localStorage
const persister = createSyncStoragePersister({
  storage: window.localStorage,
  key: "blog-query-cache",
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister, maxAge: 1000 * 60 * 60 * 24 }}
      >
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PersistQueryClientProvider>
    </HelmetProvider>
  </React.StrictMode>,
);


