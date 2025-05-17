import { Github, Mail, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function SoicalLinks() {
    return (
        <div className="flex gap-4">
            <Link
                href="mailto:contact@example.com"
                className="bg-gray-800 hover:bg-purple-900 p-3 rounded-full transition-colors"
            >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
            </Link>
            <Link href="#" className="bg-gray-800 hover:bg-purple-900 p-3 rounded-full transition-colors">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
            </Link>
            <Link href="#" className="bg-gray-800 hover:bg-purple-900 p-3 rounded-full transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
            </Link>
            <Link href="#" className="bg-gray-800 hover:bg-purple-900 p-3 rounded-full transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
            </Link>
        </div>
    )
}