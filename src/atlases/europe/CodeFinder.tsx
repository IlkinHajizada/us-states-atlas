import { useState } from 'react';
import { useContent } from '@/i18n/client';
import { placePath } from '@/i18n/routes';
import type { Edition } from '@/i18n/types';
import { nameOf } from '@/lib/names';
import type { EuropeContent } from './types';

const START = '+48';

/** Finds countries by what a phone number, a web address or a car shows. */
export default function CodeFinder({ edition }: { edition: Edition }) {
  const content = useContent(edition) as EuropeContent;
  const { atlas } = content;
  const t = content.ui.own.finder;
  const [value, setValue] = useState(START);

  const typed = value.trim().toUpperCase();
  const digits = typed.replace(/^(\+|00)/, '').replace(/\s/g, '');
  const matches = atlas.codes.flatMap((code) => {
    const { callingCode = '', domain, vehicleCode } = atlas.places[code].country ?? {};
    const kinds = [
      /^\d+$/.test(digits) && digits.startsWith(callingCode) && t.phone,
      typed && domain?.toUpperCase() === `.${typed.replace(/^\./, '')}` && t.domain,
      typed && vehicleCode === typed && t.plate,
    ].filter(Boolean);
    return kinds.length ? [{ code, kinds }] : [];
  });

  return (
    <div className="finder">
      <p>{t.hint}</p>
      <label>
        {t.label}
        <input
          value={value}
          placeholder={t.example}
          autoComplete="off"
          autoCapitalize="characters"
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <p className="soft">{t.example}</p>
      <ul aria-live="polite">
        {matches.map(({ code, kinds }) => (
          <li key={code}>
            <a href={placePath(edition, atlas.places[code])}>{nameOf(content, code)}</a> ({kinds.join(', ')})
          </li>
        ))}
        {typed && !matches.length && <li>{t.none}</li>}
      </ul>
    </div>
  );
}
