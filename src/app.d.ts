// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			portfolio: typeof import('../static/data/data.json');
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
