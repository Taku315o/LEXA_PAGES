import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

test("only App Store clicks send a coarse source without query or deck IDs", () => {
  const calls: string[] = [];
  let click!: (event: unknown) => void;
  runInNewContext(readFileSync(new URL("../../public/store-click.js", import.meta.url), "utf8"), {
    document: { addEventListener(_: string, handler: typeof click) { click = handler; } },
    location: { pathname: "/d/12345" },
    fetch: async (url: string) => calls.push(url),
  });
  for (const hostname of ["example.com", "apps.apple.com"]) {
    click({target:{closest: () => ({hostname})}});
  }
  assert.deepEqual(calls, ["/events/store/deck"]);
});

test("learning pages have a separate source from the English landing page", () => {
  const calls: string[] = [];
  runInNewContext(readFileSync(new URL("../../public/store-click.js", import.meta.url), "utf8"), {
    document: { addEventListener(_: string, handler: (event: unknown) => void) {
      handler({target:{closest: () => ({hostname:"apps.apple.com"})}});
    } },
    location: { pathname: "/learn/test" },
    fetch: async (url: string) => calls.push(url),
  });
  assert.deepEqual(calls, ["/events/store/learn"]);
});
