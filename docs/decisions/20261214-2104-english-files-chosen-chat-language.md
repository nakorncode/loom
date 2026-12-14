---
id: 20261214-2104-english-files-chosen-chat-language
status: in-force
superseded_by: none
created: 2026-12-14T21:04:00+07:00
work_item: 20261214-2104-general-user-loom
---

# Files are English, and the chat language is asked at setup

## Decision

Every file, commit message and identifier is English. `loom-init` asks which language to talk to the owner
in and records it in `docs/LOOM.md`; skills carry no other language.

## Why

Models write English documents better than most other languages, and an owner should not have to chat in
English. Rejected: documents in the owner's language; guessing the language from each message.

## Consequences

An owner who does not read English relies on the summaries in chat.
