import { state, net } from "../core/state.js";
export const $ = (id) => document.getElementById(id);
export const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const asset = (p) => window.SUPPER_ASSETS?.[p] || p;
export const pad = (n) => String(n).padStart(2, "0");
export function names() {
  return state.mode === "solo"
    ? [state.db.names[0], "小月亮"]
    : state.mode === "online" && net.netNames
      ? net.netNames
      : state.db.names;
}
export function avatar(p, cls = "") {
  return `<img class="avatar ${cls}" src="${p === 0 ? "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20rx%3D%2218%22%20fill%3D%22%233a2542%22%2F%3E%3Cpath%20d%3D%22M48%2036Q48%2023%2056%2021%22%20fill%3D%22none%22%20stroke%3D%22%23b4a579%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2248%22%20cy%3D%2254%22%20rx%3D%2228%22%20ry%3D%2222%22%20fill%3D%22%23cf765f%22%2F%3E%3Cellipse%20cx%3D%2248%22%20cy%3D%2254%22%20rx%3D%2217%22%20ry%3D%2222%22%20fill%3D%22%23eaa377%22%2F%3E%3Cpath%20d%3D%22M31%2051l6-5%204%207zm24%202l4-7%206%205zm-16%206q9%2012%2018%200z%22%20fill%3D%22%2359324a%22%2F%3E%3C%2Fsvg%3E" : "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20rx%3D%2218%22%20fill%3D%22%23322746%22%2F%3E%3Cpath%20d%3D%22M59%2025a25%2025%200%201%200%2012%2037A24%2024%200%200%201%2059%2025z%22%20fill%3D%22%23f2d397%22%2F%3E%3Cpath%20d%3D%22M68%2027l3%207%207%203-7%203-3%207-3-7-7-3%207-3zM23%2027l2%204%204%202-4%202-2%204-2-4-4-2%204-2z%22%20fill%3D%22%23f1bb97%22%2F%3E%3C%2Fsvg%3E"}" alt="${p === 0 ? "南瓜帽女巫角色" : "小月亮角色"}">`;
}
export function sticker(n, cls = "") {
  return `<img class="sticker ${cls}" src="${asset("assets/journal-v5/" + n + ".png")}" alt="" aria-hidden="true">`;
}
export function photo(id, t = state.theme) {
  let d = t.dishes[id];
  if (d.image)
    return `<img class="food-photo" src="${asset(d.image)}" alt="${esc(d.name)}">`;
  return `<span class="food-photo" role="img" aria-label="${esc(d.name)}" style="--atlas:url('${asset("assets/" + t.id + ".webp")}');--px:${((id % 4) * 100) / 3}%;--py:${(Math.floor(id / 4) * 100) / 3}%"></span>`;
}
