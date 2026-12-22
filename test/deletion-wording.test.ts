import { describe, it, expect } from "vitest";
import { connect } from "./helpers.js";

// Two rules for the texts an assistant reads. The user must be warned that a
// delete cannot be taken back, and must not be told that the stored files are
// erased: today a delete takes faces out of search and out of the API, and the
// encrypted files behind them stay. When an erase job runs, change the texts and
// the second rule together.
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

  it("never says the stored data is erased", async () => {
    const { client } = await connect();
    const { tools } = await client.listTools();
    const res = await client.readResource({ uri: "sightradar://docs/pricing-and-limits" });
    const all = [JSON.stringify(tools), client.getInstructions(), JSON.stringify(res)].join("\n");
    expect(all).not.toMatch(/purged|purges|permanently erase|verified gone|faces are gone|erased for good/i);
    expect(client.getInstructions()).toMatch(/not erased yet/);
    expect(JSON.stringify(res)).toMatch(/not running yet/);
  });
});
