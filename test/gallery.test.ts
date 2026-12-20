import test from "node:test";
import assert from "node:assert/strict";

import { handleGalleryRequest } from "../lib/gallery";

const originalFetch = global.fetch;

test.afterEach(() => {
  global.fetch = originalFetch;
});

test("handleGalleryRequest falls back to the local archive when Drive config is missing", async () => {
  const result = await handleGalleryRequest({}, {});
  const items = result.body.items as Array<{ url: string | null }>;

  assert.equal(result.status, 200);
  assert.equal(result.body.source, "local-archive");
  assert.equal(result.body.fallbackReason, "CONFIG_MISSING");
  assert.ok(items.length > 0);
  assert.ok(items.every((item) => item.url?.startsWith("/images/")));
});

test("handleGalleryRequest falls back to the local archive when Drive errors", async () => {
  global.fetch = (async () =>
    new Response(JSON.stringify({ error: { message: "Drive exploded" } }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })) as typeof fetch;

  const result = await handleGalleryRequest(
    {},
    {
      apiKey: "drive-key",
      rootFolderId: "folder-123",
    },
  );

  assert.equal(result.status, 200);
  assert.equal(result.body.source, "local-archive");
  assert.equal(result.body.fallbackReason, "DRIVE_ERROR");
});

test("handleGalleryRequest returns Google Drive items when the live request succeeds", async () => {
  global.fetch = (async () =>
    new Response(
      JSON.stringify({
        files: [
          {
            id: "folder-1",
            name: "Cats",
            mimeType: "application/vnd.google-apps.folder",
          },
          {
            id: "img-1",
            name: "lion.jpg",
            mimeType: "image/jpeg",
            thumbnailLink: "https://example.com/thumb=s220",
          },
        ],
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    )) as typeof fetch;

  const result = await handleGalleryRequest(
    {},
    {
      apiKey: "drive-key",
      rootFolderId: "folder-123",
    },
  );

  assert.equal(result.status, 200);
  assert.equal(result.body.source, "google-drive");
  assert.deepEqual(result.body.items, [
    {
      id: "folder-1",
      isFolder: true,
      name: "Cats",
      url: null,
    },
    {
      id: "img-1",
      isFolder: false,
      name: "lion.jpg",
      url: "https://example.com/thumb=s1600",
    },
  ]);
});

test("invalid Drive folder IDs never reach Google", async () => {
  let requested = false;
  global.fetch = async () => { requested = true; throw new Error(); };
  const result = await handleGalleryRequest({ folderId: "invalid' folder" }, { apiKey: "key", rootFolderId: "root" });
  assert.equal(result.status, 400);
  assert.equal(requested, false);
});

test("the gallery archive and homepage reference intact binary assets", async () => {
  const { readFileSync } = await import("node:fs");
  const { imageAssets } = await import("../src/imageAssets");
  const { body } = await handleGalleryRequest({}, {});
  const urls = (body.items as { url: string }[]).map(item => item.url);
  for (const url of new Set([...urls, ...Object.values(imageAssets)])) {
    const bytes = readFileSync("public" + url);
    const signature = url.endsWith(".png") ? "89504e470d0a1a0a" : "ffd8ff";
    assert.equal(bytes.subarray(0, signature.length / 2).toString("hex"), signature, url);
  }
});
