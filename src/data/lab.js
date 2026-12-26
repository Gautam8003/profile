export const API_GROUPS = [
  {
    id: 'velzo',
    name: 'VELZO Marketplace API',
    baseLabel: 'Express · /api/v1 & /api/health',
    endpoints: [
      {
        id: 'velzo-health',
        method: 'GET',
        path: '/api/health',
        summary: 'Service liveness and Supabase PostgreSQL connectivity probe.',
        statusCodes: ['200 OK', '503 Service Unavailable'],
        requestSample: null,
        responseSample: {
          status: 'ok',
          service: 'velzo-api',
          version: 'v1',
          database: 'connected',
          timestamp: '2026-12-25T15:30:00Z'
        }
      },
      {
        id: 'velzo-catalog',
        method: 'GET',
        path: '/api/v1/catalog?role=customer&category=fabric',
        summary: 'List active fabrics and ready-made garments with pagination metadata.',
        statusCodes: ['200 OK', '400 Bad Request'],
        requestSample: null,
        responseSample: {
          page: 1,
          limit: 12,
          total: 2,
          items: [
            {
              id: 'cat_linen_01',
              title: 'Unbleached Cotton Linen (2.5m)',
              category: 'fabric',
              sellerRole: 'SELLER',
              priceInr: 1450,
              available: true
            },
            {
              id: 'cat_kurta_04',
              title: 'Handloom Mandarin Collar Kurta',
              category: 'ready-made',
              sellerRole: 'SELLER',
              priceInr: 2200,
              available: true
            }
          ]
        }
      },
      {
        id: 'velzo-order',
        method: 'POST',
        path: '/api/v1/orders',
        summary: 'Submit a custom tailoring order attaching structured garment measurements.',
        statusCodes: ['201 Created', '400 Validation Error', '401 Unauthorized'],
        requestSample: {
          tailorId: 'usr_tailor_19',
          fabricItemId: 'cat_linen_01',
          garmentType: 'shirt',
          measurements: {
            chestIn: 39,
            shoulderIn: 17.5,
            sleeveIn: 24.5,
            lengthIn: 28
          }
        },
        responseSample: {
          id: 'ord_01j8vx9',
          status: 'REQUESTED',
          roleVisibility: ['CUSTOMER', 'TAILOR'],
          createdAt: '2026-12-25T15:32:10Z'
        }
      },
      {
        id: 'velzo-status',
        method: 'PUT',
        path: '/api/v1/orders/:id/status',
        summary: 'Advance fulfillment state for an assigned tailor or seller.',
        statusCodes: ['200 OK', '403 Forbidden', '404 Not Found'],
        requestSample: {
          status: 'IN_STITCHING',
          note: 'Measurements verified; cutting scheduled.'
        },
        responseSample: {
          id: 'ord_01j8vx9',
          previousStatus: 'REQUESTED',
          status: 'IN_STITCHING',
          updatedAt: '2026-12-25T16:10:00Z'
        }
      }
    ]
  },
  {
    id: 'bank',
    name: 'FastAPI Bank Management System',
    baseLabel: 'FastAPI · Three-Tier REST',
    endpoints: [
      {
        id: 'bank-create',
        method: 'POST',
        path: '/api/accounts',
        summary: 'Register a new account with validated non-negative opening balance.',
        statusCodes: ['201 Created', '422 Unprocessable Entity'],
        requestSample: {
          holder_name: 'Arjun Menon',
          account_type: 'SAVINGS',
          initial_deposit: 5000.0
        },
        responseSample: {
          account_id: 'ACC-10042',
          holder_name: 'Arjun Menon',
          account_type: 'SAVINGS',
          balance: 5000.0,
          status: 'ACTIVE'
        }
      },
      {
        id: 'bank-get',
        method: 'GET',
        path: '/api/accounts/{account_id}',
        summary: 'Fetch account metadata and current SQL ledger balance.',
        statusCodes: ['200 OK', '404 Not Found'],
        requestSample: null,
        responseSample: {
          account_id: 'ACC-10042',
          holder_name: 'Arjun Menon',
          balance: 3750.0,
          currency: 'INR'
        }
      },
      {
        id: 'bank-transfer',
        method: 'POST',
        path: '/api/transactions/transfer',
        summary: 'Execute an atomic debit and credit transfer with balance guardrails.',
        statusCodes: ['200 OK', '404 Not Found', '409 Insufficient Funds'],
        requestSample: {
          from_account_id: 'ACC-10042',
          to_account_id: 'ACC-10088',
          amount: 1250.0,
          reference: 'Invoice settlement'
        },
        responseSample: {
          txn_id: 'TXN-90218',
          status: 'COMMITTED',
          debited: 1250.0,
          from_balance: 3750.0,
          to_balance: 8250.0
        }
      },
      {
        id: 'bank-ledger',
        method: 'GET',
        path: '/api/accounts/{account_id}/ledger',
        summary: 'Read chronological append-only ledger rows for audit visibility.',
        statusCodes: ['200 OK', '404 Not Found'],
        requestSample: null,
        responseSample: {
          account_id: 'ACC-10042',
          entries: [
            { txn_id: 'TXN-90190', type: 'CREDIT', amount: 5000.0 },
            { txn_id: 'TXN-90218', type: 'DEBIT', amount: 1250.0 }
          ]
        }
      }
    ]
  }
];

export const POST_MORTEMS = [
  {
    id: 'prisma-supabase',
    title: 'Diagnosing Prisma P1000 & P1001 Errors Against Supabase PostgreSQL',
    area: 'Database & ORM',
    tags: ['Prisma', 'Supabase', 'PostgreSQL'],
    symptom: 'Migrations and API boot checks failed intermittently with P1000 (authentication failed) and P1001 (cannot reach database server) even though dashboard credentials appeared correct.',
    rootCause: 'Special characters inside the generated database password were left unencoded in the connection URI, and Prisma migrations were pointed at the transaction pooler port (6543) instead of the direct session host.',
    fix: 'URL-encoded special characters in the password, split DATABASE_URL (pooled runtime connection with pgbouncer flags) from DIRECT_URL (direct connection for prisma migrate), and added a dedicated /api/health query probe.',
    verification: 'Confirmed both prisma migrate status and runtime health probes returned cleanly across cold restarts without leaking connection strings in client logs.'
  },
  {
    id: 'vercel-razorpay-build',
    title: 'Decoupling Next.js Vercel Builds from Build-Time Payment SDK Coupling',
    area: 'CI/CD & Payments',
    tags: ['Next.js', 'Vercel', 'Razorpay'],
    symptom: 'Frontend production deployments on Vercel aborted during page compilation when Razorpay key_id was absent from frontend build environment variables.',
    rootCause: 'The payment client SDK was instantiated at module top-level inside shared routes, causing Next.js build-time evaluation to throw whenever secret credentials lived only on the backend host.',
    fix: 'Moved payment order creation strictly behind the Express/Node backend API, initialized the Razorpay client lazily inside the request handler, and kept the frontend build free of server payment keys.',
    verification: 'Frontend preview and production builds on Vercel succeed with zero payment secrets configured, while checkout flows obtain order tokens strictly at runtime.'
  },
  {
    id: 'esp32-pca9685-cv',
    title: 'Wiring ESP32 DevKit I2C Control to PCA9685 & ESP32-CAM Flask Vision',
    area: 'Embedded IoT & CV',
    tags: ['ESP32', 'PCA9685', 'OpenCV', 'Flask'],
    symptom: 'Driving multiple MG996R servos directly from microcontroller pins caused brownout resets and jittery arm articulation while streaming camera frames over Wi-Fi.',
    rootCause: 'High stall-current spikes from concurrent servos shared the logic supply rail, and running frame analysis alongside PWM timing starved microcontroller tasks.',
    fix: 'Routed all servo PWM channels through an I2C PCA9685 driver powered by an isolated rail with a shared ground, and offloaded bottle detection to an external Flask + OpenCV server consuming the ESP32-CAM stream.',
    verification: 'Multi-servo pick-and-place cycles executed smoothly without brownout resets while the external Flask server returned steady bounding-box offsets for steering commands.'
  }
];
