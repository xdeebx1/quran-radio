import { READERS } from '../data/readers';
import { readerName } from './Quiz';
import { Icon } from './Icon';

export function TapeDownload({
  i,
  className = `tape-dl`
}) {
  return <a className={className} href={`/download/${READERS[i].id}.png`} download={`شريط القارئ ${readerName(i)}.png`}>
      <Icon name="download" />
      حمّل الشريط
    </a>;
}
