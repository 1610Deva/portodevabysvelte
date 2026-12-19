export type Project = (typeof import('../../static/data/data.json'))['projects'][number];
export const cv = 'https://drive.google.com/file/d/1V7t-6Xt8eU5W6EV0qrhwU3ownpBvLRNp/view?usp=sharing';
export const email = 'nandanadevadatta161006@gmail.com';
export const socials = [
	{ name: 'GitHub', href: 'https://github.com/1610Deva' },
	{ name: 'LinkedIn', href: 'https://www.linkedin.com/in/devadattagiri/' },
	{ name: 'Instagram', href: 'https://www.instagram.com/gusdevadatta_/' }
];

export function asset(path: string) {
	return path.replace(/^\.\./, '');
}
