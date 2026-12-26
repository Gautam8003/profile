const PRESETS = [
  {
    id: 'salon-booking',
    match: /salon|barber|spa|beauty|hair|groom/i,
    title: 'Salon Booking Portal with Automated Reminders',
    summary: 'Multi-service slot booking platform with stylist schedules, customer accounts, deposit readiness, and SMS/WhatsApp reminder hooks.',
    entities: ['Service', 'Stylist', 'Customer', 'Appointment', 'ReminderLog'],
    prismaSchema: `model Service {
  id           String        @id @default(cuid())
  name         String
  durationMin  Int
  priceInr     Int
  appointments Appointment[]
}

model Stylist {
  id           String        @id @default(cuid())
  name         String
  shiftStart   String
  shiftEnd     String
  appointments Appointment[]
}

model Appointment {
  id         String   @id @default(cuid())
  customerId String
  stylistId  String
  serviceId  String
  startsAt   DateTime
  status     String   @default("CONFIRMED")
  remindedAt DateTime?
  stylist    Stylist  @relation(fields: [stylistId], references: [id])
  service    Service  @relation(fields: [serviceId], references: [id])
}`,
    routes: [
      { method: 'GET', path: '/api/v1/services', desc: 'List bookable services with duration and pricing' },
      { method: 'GET', path: '/api/v1/availability?stylistId=&date=', desc: 'Compute non-overlapping time slots' },
      { method: 'POST', path: '/api/v1/appointments', desc: 'Create booking inside serializable transaction' },
      { method: 'POST', path: '/api/v1/reminders/dispatch', desc: 'Queue 24h and 2h appointment notifications' }
    ],
    milestones: [
      { phase: 'Phase 1', scope: 'Schema design, service catalog, stylist availability engine' },
      { phase: 'Phase 2', scope: 'Booking flow UI, conflict guardrails, admin calendar' },
      { phase: 'Phase 3', scope: 'Reminder webhook integration, SEO launch, handover docs' }
    ]
  },
  {
    id: 'clinic-tracker',
    match: /clinic|doctor|patient|hospital|dental|appointment/i,
    title: 'Clinic Appointment & Follow-Up Tracker',
    summary: 'Role-scoped scheduling system for receptionists and doctors with queue tokens, visit notes metadata, and follow-up reminders.',
    entities: ['Patient', 'Doctor', 'QueueSlot', 'VisitSummary', 'FollowUpTask'],
    prismaSchema: `model Patient {
  id        String      @id @default(cuid())
  fullName  String
  phoneHash String
  visits    QueueSlot[]
}

model Doctor {
  id         String      @id @default(cuid())
  name       String
  department String
  slots      QueueSlot[]
}

model QueueSlot {
  id          String   @id @default(cuid())
  patientId   String
  doctorId    String
  tokenNumber Int
  visitDate   DateTime
  status      String   @default("WAITING")
  patient     Patient  @relation(fields: [patientId], references: [id])
  doctor      Doctor   @relation(fields: [doctorId], references: [id])
}`,
    routes: [
      { method: 'POST', path: '/api/v1/patients', desc: 'Register patient with minimal non-sensitive fields' },
      { method: 'POST', path: '/api/v1/queue/check-in', desc: 'Assign next sequential token number per doctor' },
      { method: 'PUT', path: '/api/v1/queue/:id/status', desc: 'Advance token from WAITING to IN_CONSULT or DONE' },
      { method: 'GET', path: '/api/v1/followups/due', desc: 'List follow-up reminders scheduled for today' }
    ],
    milestones: [
      { phase: 'Phase 1', scope: 'RBAC auth, doctor schedule & daily queue token model' },
      { phase: 'Phase 2', scope: 'Reception check-in console & doctor dashboard' },
      { phase: 'Phase 3', scope: 'Follow-up scheduling, audit logging, deployment hardening' }
    ]
  },
  {
    id: 'inventory-dashboard',
    match: /inventory|stock|warehouse|sku|supplier|pos|order/i,
    title: 'Inventory & Low-Stock Alert Dashboard',
    summary: 'SKU tracking workspace with movement ledger, reorder thresholds, supplier purchase orders, and CSV export reporting.',
    entities: ['Product', 'Warehouse', 'StockLedger', 'Supplier', 'ReorderAlert'],
    prismaSchema: `model Product {
  id            String        @id @default(cuid())
  sku           String        @unique
  name          String
  reorderLevel  Int
  movements     StockLedger[]
}

model StockLedger {
  id         String   @id @default(cuid())
  productId  String
  deltaQty   Int
  reason     String
  actorId    String
  createdAt  DateTime @default(now())
  product    Product  @relation(fields: [productId], references: [id])
}

model ReorderAlert {
  id         String   @id @default(cuid())
  productId  String
  status     String   @default("OPEN")
  detectedAt DateTime @default(now())
}`,
    routes: [
      { method: 'GET', path: '/api/v1/inventory/summary', desc: 'Aggregate SKU counts, value, and open alerts' },
      { method: 'POST', path: '/api/v1/stock/movements', desc: 'Append immutable IN/OUT stock ledger entry' },
      { method: 'GET', path: '/api/v1/alerts?status=OPEN', desc: 'Fetch SKUs below reorder threshold' },
      { method: 'POST', path: '/api/v1/reports/export', desc: 'Generate validated CSV movement report' }
    ],
    milestones: [
      { phase: 'Phase 1', scope: 'Append-only stock ledger schema & SKU import' },
      { phase: 'Phase 2', scope: 'Low-stock trigger logic, alerts table & filter UI' },
      { phase: 'Phase 3', scope: 'Supplier PO export, role permissions, cloud deployment' }
    ]
  }
];

function buildCustomBlueprint(prompt) {
  const words = prompt
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .slice(0, 6);
  const label = words.length ? words.slice(0, 4).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') : 'Custom Web Platform';
  const primary = words.find((w) => !['with', 'that', 'from', 'build', 'want', 'need', 'app', 'portal', 'system', 'dashboard'].includes(w.toLowerCase())) || 'Record';
  const entityName = primary[0].toUpperCase() + primary.slice(1).replace(/s$/i, '');

  return {
    id: 'custom-brief',
    title: `${label} — System Blueprint`,
    summary: `Deterministic architecture breakdown derived from brief: "${prompt.slice(0, 140)}${prompt.length > 140 ? '…' : ''}".`,
    entities: ['User', 'Workspace', entityName, 'WorkflowEvent', 'AuditLog'],
    prismaSchema: `model Workspace {
  id        String       @id @default(cuid())
  name      String
  createdAt DateTime     @default(now())
  items     ${entityName}[]
}

model ${entityName} {
  id          String   @id @default(cuid())
  workspaceId String
  title       String
  status      String   @default("ACTIVE")
  updatedAt   DateTime @updatedAt
  workspace   Workspace @relation(fields: [workspaceId], references: [id])
}

model AuditLog {
  id        String   @id @default(cuid())
  action    String
  entityId  String
  createdAt DateTime @default(now())
}`,
    routes: [
      { method: 'GET', path: '/api/health', desc: 'Service liveness and database connectivity probe' },
      { method: 'GET', path: `/api/v1/${entityName.toLowerCase()}s`, desc: 'Paginated list with status and search filters' },
      { method: 'POST', path: `/api/v1/${entityName.toLowerCase()}s`, desc: 'Validate payload and persist new record' },
      { method: 'PUT', path: `/api/v1/${entityName.toLowerCase()}s/:id`, desc: 'Update record state and append audit log' }
    ],
    milestones: [
      { phase: 'Phase 1', scope: 'Discovery scope, relational schema, versioned API contract' },
      { phase: 'Phase 2', scope: 'Core workflow UI, validation guards, staging deploy' },
      { phase: 'Phase 3', scope: 'Security hardening, docs, production release & handover' }
    ]
  };
}

export function buildAgentSpecReplay(prompt) {
  const clean = typeof prompt === 'string' ? prompt.trim() : '';
  const preset = PRESETS.find((item) => item.match.test(clean));
  const core = preset || buildCustomBlueprint(clean || 'Custom operations portal');

  return {
    id: core.id,
    title: core.title,
    summary: core.summary,
    entities: core.entities,
    prismaSchema: core.prismaSchema,
    routes: core.routes,
    milestones: core.milestones,
    validation: {
      schemaChecked: true,
      requiredKeys: ['title', 'entities', 'prismaSchema', 'routes', 'milestones'],
      estimatedEndpoints: core.routes.length,
      executionMode: 'deterministic-offline-replay'
    }
  };
}
