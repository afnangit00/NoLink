import { FaInstagram, FaLinkedin, FaYoutube, FaGithub, FaTwitter, FaCoffee, FaGlobe, FaBriefcase, FaExternalLinkAlt } from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";
import { IoMdMailOpen } from "react-icons/io";
import type { ComponentType } from "react";

type IconComponent = ComponentType<{ className?: string }>;

const ICON_MAP: Record<string, IconComponent> = {
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
  github: FaGithub,
  twitter: FaTwitter,
  x: FaTwitter,
  whatsapp: FiMessageCircle,
  email: IoMdMailOpen,
  mail: IoMdMailOpen,
  portfolio: FaBriefcase,
  website: FaGlobe,
  web: FaGlobe,
  support: FaCoffee,
};

export function getLinkIcon(iconKey: string | null, title: string): IconComponent {
  const key = (iconKey || title || '').toLowerCase().trim();

  if (ICON_MAP[key]) {
    return ICON_MAP[key];
  }

  for (const [name, IconComponent] of Object.entries(ICON_MAP)) {
    if (key.includes(name)) {
      return IconComponent;
    }
  }

  return FaExternalLinkAlt;
}