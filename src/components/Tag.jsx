import { ReactComponent as SoloIcon } from '../assets/icons/Solo.svg';
import { ReactComponent as CollaborationIcon } from '../assets/icons/Collaboration.svg';

export default function Tag ({ tag, icon }) {
  return (
    <span className="bg-[var(--secondary)]/40 text-color text-[14px] px-2 py-[0.2em] w-fit h-fit rounded-[10px] flex justify-center items-center gap-2">
      {tag}
      {tag === "Solo" ? icon = <SoloIcon /> : ''}
      {tag === "Collaboration" ? icon = <CollaborationIcon /> : ''}
    </span>
  );
}