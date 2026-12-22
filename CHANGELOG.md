# Changelog

## 0.2.2

- The warnings stay: after 7 days, or at once with `immediate` or `compliance`, a delete can never be restored.
- Tool descriptions, the server instructions, the limits resource and the README say what a delete does today: deleted faces disappear from search and from the API at once, and the encrypted files behind them are not erased yet. `verified_zero` is described as what it checks. No tool or behaviour changes.

## 0.2.1

- The consent rule from our acceptable use policy is now written where the model reads it: the server instructions and the `register_selfie`, `search_faces`, `index_photo` and `submit_batch` descriptions say to process only photos the user has the right to process, and to register or search with a person's selfie only with that person's consent. No tool or behaviour changes.

## 0.2.0

- Removed `create_api_key`. A new key is an unrestricted, non-expiring credential, more than an AI connection's permission should hand out; create keys in the dashboard.
- Replacing a photo's stored faces now needs the `delete` permission and is marked destructive: `index_photo` and `submit_batch` no longer take `override`; use `reindex_photo` or `submit_reindex_batch`.

## 0.1.2

- Name: the server is now "SightRadar Face Recognition API MCP Server" in the README, the npm description, the MCP Registry entry (`title`) and the `initialize` server title. No tool or behaviour changes.

## 0.1.1

- `delete_collection`: an `immediate` or `compliance` erase of a collection that still holds faces or selfies now answers `confirmation_required` until `confirm_erase=true`. The API skips its own confirmation for those flags, so one call could erase a full collection.
- Errors whose body is an HTML page (a proxy or CDN error) come back as `upstream_unavailable` with the status and request id, never as markup.
- `collection_id` and `photo_id` are checked before the call: `.`, `..`, `/`, `\` and control characters are refused with a clear message instead of a router 404.
- A doubled `X-Request-Id` (`a,a`) is reported once.
- `index_photo` and `submit_batch` say a photo_id must be unique across collections (some older accounts share photo ids between collections).
- Release workflow: npm publishing uses trusted publishing (OIDC) with an `NPM_TOKEN` fallback, and skips a version that is already on npm, so pushing a tag for the MCP Registry no longer fails the Publish job.
- Descriptions: `submit_batch` says `op=match` results reach only a webhook today; `delete_photo` says unknown ids still answer `deleted=true`.
- Pricing and limits: at most 10 billable requests in flight per account (the next one gets HTTP 429 `concurrency_limit_exceeded`, uncharged); a `search_by_point_id` answered `point_not_found` is not charged; a batch that repeats an `external_id` is refused with HTTP 400 `duplicate_external_id` before any charge, and the tool result explains it.

## 0.1.0

First release: 39 tools covering collections, face indexing and search, selfies, detect, compare, batches, webhooks, usage, API keys, profile, billing settings, invoices, notifications and team members. Three prompts (find_person_in_event, index_event_photos, account_health) and two resources (pricing and limits, collection by id). Local stdio server with API key auth, scopes and local file uploads.
