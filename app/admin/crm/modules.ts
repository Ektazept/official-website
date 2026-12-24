import admin from "@/util/admin-data.json";

export const MODULES = admin.crm.labels;

export type ModuleId = keyof typeof MODULES;

export function isModule(id: string): id is ModuleId {
    return Object.prototype.hasOwnProperty.call(MODULES, id);
}

export const NAV_SECTIONS = admin.crm.sections.map(({ title, items }) => ({
    title,
    items: items.filter(isModule),
}));
