export const MODULES = {
    dashboard: 'Dashboard',
    analytics: 'Analytics',
    crm: 'CRM',
    leads: 'Leads',
    sales: 'Sales',
    marketing: 'Marketing',
    services: 'Services',
    orders: 'Orders',
    inventory: 'Inventory',
    purchasing: 'Purchasing',
    accounting: 'Accounting',
    invoices: 'Invoices',
    payments: 'Payments',
    projects: 'Projects',
    tasks: 'Tasks',
    calendar: 'Calendar',
    employees: 'Employees',
    attendance: 'Attendance',
    payroll: 'Payroll',
    leave: 'Leave',
    subscriptions: 'Subscriptions',
    plans: 'Plans',
    tickets: 'Tickets',
    knowledge: 'Knowledge base',
    reports: 'Reports',
    organization: 'Organization',
    settings: 'Settings',
    help: 'Help & support',
};

export type ModuleId = keyof typeof MODULES;

export function isModule(id: string): id is ModuleId {
    return Object.prototype.hasOwnProperty.call(MODULES, id);
}

export const NAV_SECTIONS: { title: string; items: ModuleId[] }[] = [
    { title: 'Overview', items: ['dashboard', 'analytics'] },
    { title: 'Sales & CRM', items: ['crm', 'leads', 'sales', 'marketing', 'services'] },
    { title: 'Operations', items: ['orders', 'inventory', 'purchasing'] },
    { title: 'Finance', items: ['accounting', 'invoices', 'payments'] },
    { title: 'Projects', items: ['projects', 'tasks', 'calendar'] },
    { title: 'Human Resources', items: ['employees', 'attendance', 'payroll', 'leave'] },
    { title: 'SaaS & Subscriptions', items: ['subscriptions', 'plans'] },
    { title: 'Support', items: ['tickets', 'knowledge'] },
    { title: 'Reports', items: ['reports'] },
    { title: 'System', items: ['organization', 'settings'] },
    { title: 'Help', items: ['help'] },
];
