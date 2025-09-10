import Link from "next/link";

export default function Profile() {
    return (
        <main className="p-6 font-sans">
            <h1 className="text-2xl font-bold">My Profile 🦋</h1>
            <p className="mt-2">Nama: Frima Rizky Lianda</p>
            <p>NIM: 3312401016</p>
            <p>Jurusan: Teknik Informatika</p>
            <Link href="/" className="text-pink-500 hover:underline">Kembali ke Home</Link>
        </main>
    );
}