import { useEffect } from "react";

const normalizeLabel = (value) =>
  String(value || "")
    .replace(/\s+/g, " ")
    .trim();
const tableStructure = "thead, tbody, tr, th, td";
const compactViewport = "(max-width: 1199.95px)";

const prepareTable = (table) => {
  if (!(table instanceof HTMLTableElement)) return;
  if (
    ["keep", "scroll"].includes(table.dataset.mobileTable) ||
    table.closest('[data-mobile-table-scope="keep"]')
  )
    return;

  const headers = Array.from(table.tHead?.rows[0]?.cells || [])
    .filter((cell) => cell.tagName === "TH")
    .map((cell) => normalizeLabel(cell.textContent));
  if (!headers.length) return;

  table.classList.add("admin-responsive-table");
  Array.from(table.tBodies)
    .flatMap((section) => Array.from(section.rows))
    .forEach((row) => {
      const cells = Array.from(row.children).filter((cell) => cell.tagName === "TD");
      const fullRow = cells.length === 1 && Number(cells[0]?.colSpan || 1) > 1;
      row.classList.toggle("admin-responsive-table-full-row", fullRow);

      cells.forEach((cell, index) => {
        if (fullRow) {
          cell.removeAttribute("data-label");
          return;
        }
        const label = headers[index] || "";
        if (cell.dataset.label !== label) cell.dataset.label = label;
        cell.classList.toggle("admin-responsive-table-actions", !label);
      });
    });
};

export default function ResponsiveTableCards() {
  useEffect(() => {
    const media = window.matchMedia(compactViewport);
    const pendingTables = new Set();
    let frameId = null;

    const observer = new MutationObserver((mutations) => {
      for (const { target, addedNodes, removedNodes } of mutations) {
        const element = target instanceof Element ? target : target.parentElement;
        if (!element) continue;
        const section = element.closest("thead");
        const structureChanged =
          element.matches(`table, ${tableStructure}`) &&
          [...addedNodes, ...removedNodes].some(
            (node) => node instanceof Element && node.matches(tableStructure)
          );
        if (section || structureChanged) {
          const table = element.closest("table");
          if (table) pendingTables.add(table);
        }
        for (const node of addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node instanceof HTMLTableElement) pendingTables.add(node);
          node.querySelectorAll("table").forEach((table) => pendingTables.add(table));
        }
      }
      if (frameId !== null || pendingTables.size === 0) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        pendingTables.forEach((table) => {
          if (table.isConnected) prepareTable(table);
        });
        pendingTables.clear();
      });
    });

    const stop = () => {
      observer.disconnect();
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = null;
      pendingTables.clear();
    };
    const syncViewport = () => {
      stop();
      if (!media.matches) return;
      document.querySelectorAll("table").forEach(prepareTable);
      observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    };

    syncViewport();
    media.addEventListener("change", syncViewport);
    return () => {
      media.removeEventListener("change", syncViewport);
      stop();
    };
  }, []);

  return null;
}
