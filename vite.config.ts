import { defineConfig, loadEnv, type Plugin } from 'vite'
import path from 'path'
import type { IncomingMessage, ServerResponse } from 'http'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { handleContactRequest } from './server/erpnextContact'
import { fetchYouTubeVideos } from './server/youtubeFeed'

/** Apply server-only env vars from .env into process.env for the dev API route. */
function applyServerEnv(env: Record<string, string>): void {
  const serverKeys = [
    'ERPNEXT_BASE_URL',
    'ERPNEXT_API_KEY',
    'ERPNEXT_API_SECRET',
    'ERPNEXT_LEAD_SOURCE',
    'ERPNEXT_COMPANY',
    'ERPNEXT_OPPORTUNITY_TYPE',
  ] as const

  for (const key of serverKeys) {
    const value = env[key]
    if (typeof value === 'string' && value.length > 0) {
      process.env[key] = value
    }
  }
}


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []

    req.on('data', (chunk: Buffer) => {
      chunks.push(chunk)
    })

    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'))
    })

    req.on('error', reject)
  })
}

/** Local dev middleware that mirrors the Vercel /api/contact serverless route. */
function contactApiDevPlugin(): Plugin {
  return {
    name: 'contact-api-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/api/contact') {
          next()
          return
        }

        const response = res as ServerResponse

        if (req.method === 'OPTIONS') {
          response.statusCode = 204
          response.end()
          return
        }

        if (req.method !== 'POST') {
          response.statusCode = 405
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        try {
          const rawBody = await readRequestBody(req)
          const parsedBody = rawBody.length > 0 ? JSON.parse(rawBody) : {}
          const result = await handleContactRequest(parsedBody)

          response.statusCode = result.status
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify(result.body))
        } catch {
          response.statusCode = 500
          response.setHeader('Content-Type', 'application/json')
          response.end(
            JSON.stringify({
              ok: false,
              message: 'Unable to process the contact form request.',
            }),
          )
        }
      })
    },
  }
}

/** Local dev middleware that mirrors the Vercel /api/youtube serverless route. */
function youtubeApiDevPlugin(): Plugin {
  return {
    name: 'youtube-api-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/api/youtube') {
          next()
          return
        }

        const response = res as ServerResponse
        response.setHeader('Content-Type', 'application/json')

        try {
          const videos = await fetchYouTubeVideos()
          response.statusCode = 200
          response.end(JSON.stringify({ videos }))
        } catch {
          response.statusCode = 502
          response.end(JSON.stringify({ videos: [], error: 'Unable to load videos' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  applyServerEnv(env)

  return {
  plugins: [
    figmaAssetResolver(),
    contactApiDevPlugin(),
    youtubeApiDevPlugin(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

  // Nested HTML so /solutions ships dist/solutions/index.html (crawler-friendly).
  ssgOptions: {
    dirStyle: "nested",
  },
  }
})
