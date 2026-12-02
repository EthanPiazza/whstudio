// Types minimaux des bindings Cloudflare utilisés par le site (voir wrangler.jsonc).
declare module 'cloudflare:workers' {
	export const env: { EMAIL?: import('./lib/mailer').SendEmail };
}
