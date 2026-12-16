import type { Atlas, ClueId, PlaceCode } from '@/atlases/types';
import type { Content } from '@/i18n/types';
import { nameOf, textOf } from '@/lib/names';
import { clueById, type Strength } from '@/lib/street';

export function Sketch({ atlas, name }: { atlas: Atlas; name: string | null }) {
  const drawing = name ? atlas.sketches[name] : undefined;
  if (!drawing) return null;
  // The markup is a constant from the atlas's sketches.ts.
  return (
    <svg
      className="sketch"
      viewBox="0 0 100 100"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: drawing }}
    />
  );
}

export function ClueText({ id, content, strength }: { id: ClueId; content: Content; strength?: Strength }) {
  const { title, detail } = textOf(content.street.clues, id);
  const badge = strength && content.ui.streetCard.strength[strength];
  return (
    <>
      <Sketch atlas={content.atlas} name={clueById(content.atlas, id).sketch} />
      <span>
        <b>{title}</b> {badge && <em className={`badge is-${strength}`}>{badge}</em>}
        <small>{detail}</small>
      </span>
    </>
  );
}

/** Marker and plate of a place, side by side with their descriptions. */
export function StreetSigns({ code, content }: { code: PlaceCode; content: Content }) {
  const t = content.ui.streetCard;
  const texts = content.places[code];
  const { Marker, RoadPlate, plateTitle } = content.atlas;
  return (
    <div className="street-signs">
      <div>
        <Marker code={code} size={72} alt={t.markerAlt(nameOf(content, code))} />
        <p>
          <b>{t.marker}</b>
          <br />
          {texts.marker}
        </p>
      </div>
      <div>
        <RoadPlate code={code} />
        <p>
          <b>{plateTitle(content, code)}</b>
          <br />
          {texts.plate}
        </p>
      </div>
    </div>
  );
}
