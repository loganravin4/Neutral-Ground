/** StatsBomb's data agreement (section 1.4) requires their logo on any published analysis of their data. */
export function StatsBombCredit({ what = 'Shot and penalty data' }: { what?: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
      <span>{what}:</span>
      <img src="/statsbomb-logo.png" alt="StatsBomb" width={100} height={16} className="h-4 w-auto" />
      <span className="text-muted">open data</span>
    </span>
  );
}
