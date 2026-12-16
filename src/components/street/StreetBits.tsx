import { STATES } from '@/data/atlas';
import type { ClueId, StateCode } from '@/data/types';
import { PLATES } from '@/data/plates';
import { SKETCHES } from '@/data/sketches';
import type { Content } from '@/i18n/types';
import { textOf } from '@/lib/names';
import { clueById, type Strength } from '@/lib/street';

export function Marker({ code, size, alt }: { code: StateCode; size: number; alt: string }) {
  return (
    <img
      className="marker"
      src={`/shields/${code}.webp`}
      width={size}
      height={size}
      alt={alt}
      loading="lazy"
    />
  );
}

export function Sketch({ name }: { name: string | null }) {
  const drawing = name ? SKETCHES[name] : undefined;
  if (!drawing) return null;
  // The markup is a constant from src/data/sketches.ts.
  return (
    <svg
      className="sketch"
      viewBox="0 0 100 100"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: drawing }}
    />
  );
}

/** The standard plate the way street imagery shows it: colours only, serial blurred. */
export function BlurredPlate({ code }: { code: StateCode }) {
  const { background, ink } = PLATES[code];
  return (
    <span className="blurred-plate" style={{ background, color: ink }} aria-hidden="true">
      <b>ABC 1234</b>
    </span>
  );
}

export function ClueText({ id, content, strength }: { id: ClueId; content: Content; strength?: Strength }) {
  const { title, detail } = textOf(content.street.clues, id);
  const badge = strength && content.ui.streetCard.strength[strength];
  return (
    <>
      <Sketch name={clueById(id).sketch} />
      <span>
        <b>{title}</b> {badge && <em className={`badge is-${strength}`}>{badge}</em>}
        <small>{detail}</small>
      </span>
    </>
  );
}

/** Marker and plate of a state, side by side with their descriptions. */
export function StreetSigns({ code, content }: { code: StateCode; content: Content }) {
  const t = content.ui.streetCard;
  const texts = content.states[code];
  return (
    <div className="street-signs">
      <div>
        <Marker code={code} size={72} alt={t.markerAlt(STATES[code].name)} />
        <p>
          <b>{t.marker}</b>
          <br />
          {texts.marker}
        </p>
      </div>
      <div>
        <BlurredPlate code={code} />
        <p>
          <b>{STATES[code].frontPlate ? t.frontPlate : t.noFrontPlate}</b>
          <br />
          {texts.plate}
        </p>
      </div>
    </div>
  );
}
