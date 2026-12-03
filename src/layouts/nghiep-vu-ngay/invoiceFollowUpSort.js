const stamp = (value) => {
  if (!value) return undefined;
  const time = new Date(value).getTime();
  return Number.isFinite(time) ? time : undefined;
};

const creationTime = (row) => {
  const explicit = stamp(row.documentCreatedAt);
  if (explicit !== undefined) return explicit;
  // Compatibility for older APIs: a MongoDB ObjectId contains the creation second.
  const id = row.documentId || row.invoiceId || row.draftId || row.id || "";
  if (/^[a-f0-9]{24}$/i.test(id)) return parseInt(id.slice(0, 8), 16) * 1000;
  return stamp(row.invoiceDate) ?? -Infinity;
};

export function sortFollowUpRowsByCreation(rows) {
  return rows
    .map((row) => ({ row, time: creationTime(row) }))
    .sort((a, b) => {
      // Unlinked temporary rows stay after real documents.
      const byType = Number(Boolean(a.row.isTemporary)) - Number(Boolean(b.row.isTemporary));
      return (
        byType ||
        b.time - a.time ||
        String(b.row.documentId || b.row.draftId || b.row.id || "").localeCompare(
          String(a.row.documentId || a.row.draftId || a.row.id || "")
        )
      );
    })
    .map(({ row }) => row);
}
