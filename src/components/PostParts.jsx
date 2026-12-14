/* Building blocks used inside journal articles (src/data/postBodies.jsx). */

export function Callout({ title, children }) {
  return (
    <aside className="chamfer !mt-10 border-l-4 border-fern p-6 sm:p-7" style={{ '--c': '#F7F8F3', '--cut': '18px' }}>
      <p className="eyebrow text-loam">{title}</p>
      <div className="mt-3 space-y-3 text-[1.02rem]">{children}</div>
    </aside>
  );
}

export function HeightTable() {
  const rows = [
    ['Tall fescue', 'Sun and part shade; most common in newer Queens lawns', '3 – 4 in'],
    ['Kentucky bluegrass', 'Full sun; soft, dense, spreads to fill gaps', '2½ – 3½ in'],
    ['Perennial ryegrass', 'Sun; quick to establish, common in seed mixes', '2½ – 3½ in'],
    ['Fine fescues', 'Shade under street trees and beside buildings', '3 – 4 in'],
  ];
  return (
    <div className="relative !mt-8 overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.98rem]">
        <caption className="mb-3 text-left font-display text-[1.1rem] font-bold">Mowing heights for common Queens grasses</caption>
        <thead>
          <tr className="border-b-2 border-loam">
            <th scope="col" className="py-3 pr-4 font-display font-semibold">Grass</th>
            <th scope="col" className="py-3 pr-4 font-display font-semibold">Where you find it</th>
            <th scope="col" className="py-3 font-display font-semibold">Mow at</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([g, w, h]) => (
            <tr key={g} className="border-b border-rule">
              <th scope="row" className="py-3 pr-4 font-semibold">{g}</th>
              <td className="py-3 pr-4 text-muted">{w}</td>
              <td className="num py-3 whitespace-nowrap">{h}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
