---
name: Tracekit
description: Zero-overhead OpenTelemetry spans for Node and Deno
date: 2026-05-01
link: https://github.com/ramdev/tracekit
order: 1
header:
  image: ./images/phone.png
  video: /videos/loop.webm
  alt: Tracekit spans moving through the buffer
placeholder: true
---

Standard OpenTelemetry SDKs allocate dozens of intermediate objects per request. Tracekit replaces that with a fixed-size ring buffer.

## How it works

Spans are encoded off the main event loop. A long identifier such as `tracekit_exporter_otlp_grpc_configuration_with_a_very_long_name_that_must_wrap_on_small_screens` must not widen the page.

```ts
import { trace } from "tracekit";

export const handleOrder = trace("orders.create", async (ctx, order) => {
  ctx.setAttribute("order.id", order.id);
  return await ledger.commit(order);
});
```
