/** "CC BY-SA 3.0 de" → the licence text on creativecommons.org. Public domain has none. */
export function licenseUrl(license: string): string | undefined {
  if (license === 'CC0') return 'https://creativecommons.org/publicdomain/zero/1.0/';
  const [, kind, version, port] = /^CC (BY(?:-SA)?) ([\d.]+)(?: (\w+))?$/.exec(license) ?? [];
  if (!kind || !version) return undefined;
  return `https://creativecommons.org/licenses/${kind.toLowerCase()}/${version}/${port ? `${port}/` : ''}`;
}
