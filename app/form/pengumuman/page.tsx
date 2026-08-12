// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function PengumumanFormPage() {
	return (
		<div>
			<h1>Pengumuman</h1>
			<p>This is the pengumuman page.</p>
		</div>
	)
}
