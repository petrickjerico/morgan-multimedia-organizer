"use client"

import { ArrowRight, Film, Images, Music } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"

export default function Home() {
	const router = useRouter()
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
			{/* Navigation */}
			<nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
					<h1 className="text-2xl font-bold text-white">
						Morgan Multimedia Organizer
					</h1>
					<Button
						variant="outline"
						className="text-slate-300 border-slate-600 hover:bg-slate-800"
						onClick={() => {
							router.push("/login")
						}}
					>
						Login
					</Button>
				</div>
			</nav>

			{/* Hero Section */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
				<div className="text-center mb-12">
					<h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
						Organize Your Multimedia
					</h2>
					<p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
						Effortlessly organize, manage, and access your photos, videos, and
						music in one unified platform.
					</p>
					<div className="flex gap-4 justify-center">
						<Button size="lg" className="bg-blue-600 hover:bg-blue-700">
							Get Started
							<ArrowRight className="ml-2 h-5 w-5" />
						</Button>
						<Button
							size="lg"
							variant="outline"
							className="text-white border-slate-600 hover:bg-slate-800"
						>
							Learn More
						</Button>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				<div className="grid md:grid-cols-3 gap-6">
					<Card className="bg-slate-800 border-slate-700 hover:border-slate-500 transition">
						<CardHeader>
							<Film className="h-8 w-8 text-blue-500 mb-2" />
							<CardTitle className="text-white">Video Management</CardTitle>
							<CardDescription>
								Organize and manage all your video content seamlessly
							</CardDescription>
						</CardHeader>
						<CardContent>
							<p className="text-slate-400 text-sm">
								Tag, categorize, and search through your entire video library
								with ease.
							</p>
						</CardContent>
					</Card>

					<Card className="bg-slate-800 border-slate-700 hover:border-slate-500 transition">
						<CardHeader>
							<Images className="h-8 w-8 text-green-500 mb-2" />
							<CardTitle className="text-white">Photo Gallery</CardTitle>
							<CardDescription>
								Beautiful photo organization and management
							</CardDescription>
						</CardHeader>
						<CardContent>
							<p className="text-slate-400 text-sm">
								Automatically organize photos by date, location, or custom tags.
							</p>
						</CardContent>
					</Card>

					<Card className="bg-slate-800 border-slate-700 hover:border-slate-500 transition">
						<CardHeader>
							<Music className="h-8 w-8 text-purple-500 mb-2" />
							<CardTitle className="text-white">Music Library</CardTitle>
							<CardDescription>
								Manage your complete music collection
							</CardDescription>
						</CardHeader>
						<CardContent>
							<p className="text-slate-400 text-sm">
								Organize playlists, edit metadata, and enjoy your music
								collection.
							</p>
						</CardContent>
					</Card>
				</div>
			</section>

			{/* CTA Section */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				<Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0">
					<CardHeader className="text-center">
						<CardTitle className="text-white text-3xl">
							Ready to organize your media?
						</CardTitle>
						<CardDescription className="text-blue-100 text-lg mt-2">
							Start your free trial today, no credit card required.
						</CardDescription>
					</CardHeader>
					<CardContent className="flex justify-center">
						<Button
							size="lg"
							className="bg-white text-blue-600 hover:bg-slate-100"
						>
							Start Free Trial
						</Button>
					</CardContent>
				</Card>
			</section>

			{/* Footer */}
			<footer className="border-t border-slate-700 bg-slate-900/50 backdrop-blur mt-20">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-slate-400">
					<p>&copy; 2024 Morgan Multimedia Organizer. All rights reserved.</p>
				</div>
			</footer>
		</div>
	)
}
