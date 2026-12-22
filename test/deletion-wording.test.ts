import { describe, it, expect } from "vitest";
import { connect } from "./helpers.js";

// Two rules for the texts an assistant reads. The user must be warned that a
// delete cannot be taken back. The texts say only what the user can do and see:
// no claim that data is erased, and nothing about how it is stored.
describe("what the server says about deleting", () => {
  it("warns that a delete cannot be restored and that the user must confirm", async () => {
    const { client } = await connect();
    const { tools } = await client.listTools();
    const by = (n: string) => tools.find((t) => t.name === n)!;
    const del = by("delete_collection");
    expect(del.description).toMatch(/until purge_after \(7 days\)\. After that the user can NEVER get it back/);
    expect(del.description).toMatch(/immediate=true skips the 7 days: .* no restore/);
    expect(del.description).toMatch(/Confirm with the user before calling this/);
    expect(JSON.stringify(del.inputSchema)).toMatch(/Irreversible: the collection can never be restored/);
    expect(by("delete_photo").description).toMatch(/irreversible: the photo's faces can never be restored/);
    expect(by("delete_photo").description).toMatch(/restore_photo undoes it for 7 days.*Confirm with the user/);
    expect(client.getInstructions()).toMatch(/can never get the data back/);
    expect(client.getInstructions()).toMatch(/Always confirm deletes with the user/);
  });

  it("claims no erasure and does not describe the storage", async () => {
    const { client } = await connect();
    const { tools } = await client.listTools();
    const res = await client.readResource({ uri: "sightradar://docs/pricing-and-limits" });
    const all = [JSON.stringify(tools), client.getInstructions(), JSON.stringify(res)].join("\n");
    expect(all).not.toMatch(/purged|purges|permanently erase|verified gone|faces are gone|erased for good|audited (legal )?erasure/i);
    expect(all).not.toMatch(/encrypted|stored files|private storage|not erased yet|not running yet|proof of erasure/i);
  });
});
