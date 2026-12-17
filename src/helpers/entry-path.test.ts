import { isEntryInDirectory, isNestedPath, toEntryPath } from "./entry-path";

describe("toEntryPath", () => {
  it("joins a directory and a safe entry name", () => {
    expect(toEntryPath("/home", "notes.txt")).toBe("/home/notes.txt");
  });

  it.each(["..", "a/b", ""])("returns null for the unsafe name %p", (name) => {
    expect(toEntryPath("/home", name)).toBeNull();
  });
});

describe("isNestedPath", () => {
  it("matches only paths below the root", () => {
    expect(isNestedPath("/home/user", "/home")).toBe(true);
    expect(isNestedPath("/homework", "/home")).toBe(false);
  });
});

describe("isEntryInDirectory", () => {
  it("accepts a direct child only", () => {
    expect(isEntryInDirectory("/home/notes.txt", "/home")).toBe(true);
    expect(isEntryInDirectory("/home/user/notes.txt", "/home")).toBe(false);
  });
});
