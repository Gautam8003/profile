export const TRACE_SCENARIOS = [
  {
    id: 'marketplace-order-triage',
    label: 'Order Issue Triage',
    subtitle: 'Marketplace workflow · Tool call + schema check + human approval',
    steps: [
      {
        stage: 'User Goal',
        role: 'input',
        summary: 'Capture structured customer intent before calling any backend tools.',
        payload: {
          goal: 'Check tailoring order ord_01j8vx9 status and draft a delay update for review.',
          constraints: ['Read-only DB lookup', 'Require human approval before messaging customer'],
          channel: 'internal-ops'
        }
      },
      {
        stage: 'Planner Step',
        role: 'planner',
        summary: 'Break the goal into minimal ordered tool calls with explicit guardrails.',
        payload: {
          plan: [
            { step: 1, action: 'fetch_order_status', reason: 'Verify current state and promised date' },
            { step: 2, action: 'validate_response_schema', reason: 'Ensure required fields exist before drafting' },
            { step: 3, action: 'request_human_approval', reason: 'Prevent unreviewed outbound communication' }
          ],
          modelRoute: 'local-ollama-first / deterministic-fallback'
        }
      },
      {
        stage: 'Tool / API Call',
        role: 'tool',
        summary: 'Invoke a constrained read-only endpoint instead of open SQL access.',
        payload: {
          tool: 'GET /api/v1/orders/ord_01j8vx9',
          timeoutMs: 3000,
          responseStatus: 200,
          responseBody: {
            id: 'ord_01j8vx9',
            status: 'IN_STITCHING',
            dueDate: '2026-12-28',
            tailorAssigned: 'Studio B'
          }
        }
      },
      {
        stage: 'Schema Validation',
        role: 'validator',
        summary: 'Validate the model draft strictly against JSON schema before emitting.',
        payload: {
          schema: 'OrderUpdateDraftV1',
          checks: {
            orderIdMatches: true,
            statusEnumValid: true,
            noSecretsLeaked: true,
            requiresApprovalFlag: true
          },
          verdict: 'PASS'
        }
      },
      {
        stage: 'Output / Human Approval',
        role: 'output',
        summary: 'Pause at an explicit approval gate so an operator reviews before sending.',
        payload: {
          status: 'AWAITING_HUMAN_APPROVAL',
          draftMessage: 'Your order (ord_01j8vx9) is currently IN_STITCHING with Studio B and remains scheduled for 2026-12-28.',
          actions: ['Approve & Send', 'Edit Draft', 'Cancel']
        }
      }
    ]
  },
  {
    id: 'local-doc-extract',
    label: 'Invoice Extraction',
    subtitle: 'Local-first document pipeline · Ollama + fallback validation',
    steps: [
      {
        stage: 'User Goal',
        role: 'input',
        summary: 'Extract vendor, date, and line totals from an uploaded PDF receipt.',
        payload: {
          goal: 'Parse supplier invoice into structured accounting JSON.',
          privacyMode: 'local-only',
          sourceFile: 'supplier_invoice_sample.pdf'
        }
      },
      {
        stage: 'Planner Step',
        role: 'planner',
        summary: 'Route text extraction locally to keep financial files off paid external APIs.',
        payload: {
          plan: [
            { step: 1, action: 'extract_pdf_text', reason: 'Deterministic local OCR / text pull' },
            { step: 2, action: 'ollama_structured_extract', reason: 'Map text into InvoiceV1 schema' },
            { step: 3, action: 'verify_totals_math', reason: 'Catch LLM arithmetic errors deterministically' }
          ]
        }
      },
      {
        stage: 'Tool / API Call',
        role: 'tool',
        summary: 'Send trimmed text chunk to local Ollama endpoint with JSON format enforcement.',
        payload: {
          endpoint: 'http://127.0.0.1:11434/api/chat',
          format: 'json',
          extracted: {
            vendor: 'Metro Fabrics Supply',
            currency: 'INR',
            subtotal: 4200,
            tax: 210,
            total: 4410
          }
        }
      },
      {
        stage: 'Schema Validation',
        role: 'validator',
        summary: 'Cross-check extracted subtotal + tax against reported total in code.',
        payload: {
          schema: 'InvoiceV1',
          checks: {
            requiredFieldsPresent: true,
            currencyValid: true,
            arithmeticMatch: '4200 + 210 === 4410'
          },
          verdict: 'PASS'
        }
      },
      {
        stage: 'Output / Human Approval',
        role: 'output',
        summary: 'Emit validated JSON ready for accounting review or CSV export.',
        payload: {
          status: 'READY_FOR_REVIEW',
          destination: 'draft_expenses_queue',
          humanSignOffRequired: true
        }
      }
    ]
  }
];

export const SAMPLE_BRIEFS = [
  {
    label: 'Salon Booking Portal',
    prompt: 'Build a salon booking portal with stylist schedules, service pricing, and automated WhatsApp/SMS appointment reminders.'
  },
  {
    label: 'Clinic Appointment Tracker',
    prompt: 'Create a clinic appointment tracker with reception check-in queue tokens, doctor views, and follow-up reminders.'
  },
  {
    label: 'Inventory Dashboard',
    prompt: 'Design an inventory dashboard tracking SKUs, stock movements ledger, low-stock alerts, and CSV export reports.'
  }
];

export const LOCAL_FIRST_PRINCIPLES = [
  {
    title: 'Local Ollama First',
    description: 'Prototype extraction, classification, and routing workflows against local open-source models before committing to paid per-token APIs.'
  },
  {
    title: 'Free-Tier Model Routing',
    description: 'Separate deterministic code paths from LLM calls so routine validation stays instant and free-tier quotas cover only true ambiguity.'
  },
  {
    title: 'Strict Structured Outputs',
    description: 'Treat every model response as untrusted input: validate enums, required keys, types, and arithmetic before persisting or triggering side effects.'
  },
  {
    title: 'Deterministic Fallbacks',
    description: 'Ship graceful offline replays and explicit human-approval gates so workflows stay predictable when an endpoint times out or lacks API keys.'
  }
];
