import { Fragment } from 'react';
import type { FactLabel } from '@/atlases/types';

/** The inside of <dl class="facts">. */
export const FactRows = ({ rows }: { rows: readonly FactLabel[] }) =>
  rows.map(([label, value]) => (
    <Fragment key={label}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </Fragment>
  ));
