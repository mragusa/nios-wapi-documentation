const expectedSkips = new Map([
  ["mobile navigation is covered by mobile projects", 3],
  ["Pagefind WebAssembly search is covered in Chromium and Firefox automation", 2]
]);

export default class ExpectedSkipsReporter {
  constructor() {
    this.skips = new Map();
  }

  onTestEnd(test, result) {
    if (result.status !== "skipped") return;
    const annotations = test.annotations.filter((annotation) => annotation.type === "skip");
    for (const annotation of annotations) {
      const reason = annotation.description || "";
      this.skips.set(reason, (this.skips.get(reason) || 0) + 1);
    }
  }

  onEnd() {
    const actual = Object.fromEntries(this.skips);
    const expected = Object.fromEntries(expectedSkips);
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      throw new Error(`Expected browser QA skips ${JSON.stringify(expected)}, observed ${JSON.stringify(actual)}. Skips are not passes.`);
    }
  }
}
