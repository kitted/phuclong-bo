import { sortFollowUpRowsByCreation } from "./invoiceFollowUpSort";

test("orders all actual documents by creation time, not their business date or latest edit", () => {
  const rows = [
    {
      id: "invoice",
      invoiceDate: "2026-12-03",
      documentCreatedAt: "2026-12-03T02:01:00Z",
      lastUpdatedAt: "2026-12-04T01:00:00Z",
    },
    { id: "draft", isTemporary: true, documentCreatedAt: "2026-12-05T01:00:00Z" },
    { id: "payment", invoiceDate: "2026-12-02", documentCreatedAt: "2026-12-03T03:01:00Z" },
    { id: "return", invoiceDate: "2026-12-01", documentCreatedAt: "2026-12-03T04:01:00Z" },
  ];
  expect(sortFollowUpRowsByCreation(rows).map((row) => row.id)).toEqual([
    "return",
    "payment",
    "invoice",
    "draft",
  ]);
  expect(rows[0].id).toBe("invoice");
});

test("falls back to the ObjectId creation second on older deployments", () => {
  const earlier = { documentId: "675000000000000000000001", invoiceDate: "2026-12-03" };
  const later = { documentId: "675000010000000000000001", invoiceDate: "2026-12-01" };
  expect(sortFollowUpRowsByCreation([earlier, later])).toEqual([later, earlier]);
});
