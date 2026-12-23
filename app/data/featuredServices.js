import { services } from "./serviceContent";
import { serviceDetails } from "./serviceDetails";

const byTitle = (list, title) => list.find((entry) => entry.title === title);

const accounting = byTitle(services, "Mühasibatlıq xidmətləri");
const tax = byTitle(services, "Vergi işi və vergi hüququ");
const audit = byTitle(services, "Audit xidmətləri");
const advisory = byTitle(serviceDetails, "Maliyyə xidməti");

export const featuredServices = [
  {
    ...accounting,
    iconSvg: "accounting",
    card: "Mühasibat uçotunun təşkili və aparılması, ilkin sənədlərin işlənməsi və maliyyə hesabatlarının hazırlanması.",
    content: [accounting.content, byTitle(serviceDetails, "Mühasibatlıq xidməti").content].join(
      "\n\n"
    ),
  },
  {
    ...tax,
    iconSvg: "tax",
    title: "Vergi xidmətləri",
    card: "Vergi hesablamaları, vergi uçotu və vergi öhdəliklərinin həlli.",
    content: [tax.content, byTitle(serviceDetails, "Vergi xidməti").content].join("\n\n"),
  },
  {
    ...audit,
    iconSvg: "audit",
    card: "Maliyyə məlumatlarının və mühasibat sənədlərinin yoxlanılması.",
    content: [audit.content, byTitle(serviceDetails, "Audit xidməti").content].join("\n\n"),
  },
  {
    icon: "◈",
    iconSvg: "advisory",
    title: "Maliyyə məsləhətləri",
    card: "Biznes qərarları üçün peşəkar maliyyə məsləhətləri.",
    content: advisory.content,
  },
];

const featuredOriginals = new Set([
  "Mühasibatlıq xidmətləri",
  "Vergi işi və vergi hüququ",
  "Audit xidmətləri",
]);

export const extraServices = services
  .filter((service) => !featuredOriginals.has(service.title))
  .map((service) => ({
    ...service,
    iconSvg: service.title.startsWith("Hüquqi") ? "legal" : "hr",
  }));
