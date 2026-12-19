---
name: Tracekit
description: Zero-overhead OpenTelemetry spans for Node and Deno
downloads: "1.4M"
downloadsPeriod: mo
order: 1
placeholder: true
draft: true
version: v2.4.0
stack: [TypeScript, Rust]
license: MIT
repo: https://github.com/ramdev/tracekit
install: npm i tracekit
usage:
  lang: ts
  code: |-
    import { trace } from "tracekit";

    export const handleOrder = trace("orders.create", async (ctx, order) => {
      ctx.setAttribute("order.id", order.id);
      return await ledger.commit(order);
    });
highlights:
  - title: Lock-free ring buffer
    description: Flushes spans in a dedicated worker thread without blocking event loop ticks.
  - title: Zero-dependency core
    description: Ships as a single 14 KB gzipped package compatible with Node 20+ and Deno.
  - title: OTLP/gRPC native
    description: Streams directly to Honeycomb, Grafana Tempo, and Jaeger without sidecar collectors.
---

Standard OpenTelemetry SDKs allocate dozens of intermediate objects per request, adding measurable tail latency to high-throughput API gateways. Tracekit replaces JavaScript span buffering with a fixed-size ring buffer backed by Rust N-API.

Spans are encoded directly into OTLP protobuf frames off the main event loop, keeping p99 overhead under 40 microseconds across 25,000 requests per second.
