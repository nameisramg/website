---
title: "Idempotent queues without distributed locks"
date: 2026-11-12
description: "How to get exactly-once effects from at-least-once delivery without a lock service."
placeholder: true
header:
  video: /videos/loop.webm
  alt: A job moving through the queue
---

Placeholder post from the design mockups. This sample body shows how a post's text,
headings, lists, quotes and code look; replace it through the CMS.

## The problem

Most queues promise **at-least-once** delivery, so a consumer will sometimes see the same
message twice. The usual fix is a [distributed lock](https://en.wikipedia.org/wiki/Distributed_lock_manager),
but a lock service adds a network hop and a new way to fail.

## An idempotency key instead

Give every message a stable key, and record the key in the same transaction as the effect:

- The producer sets `idempotencyKey` once, when the message is created.
- The consumer writes the effect and the key together.
- A duplicate hits the unique index and is acknowledged without doing anything.

```ts
await db.transaction(async (tx) => {
  const seen = await tx.insertKey(message.idempotencyKey);
  if (!seen) return; // already applied: acknowledge and move on
  await tx.applyEffect(message.payload);
});
```

### When keys expire

> Keep keys at least as long as the queue's longest redelivery window.

---

The effect then happens exactly once, even though the message may arrive more than once.
