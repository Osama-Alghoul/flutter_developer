import { Github, Mail, Linkedin } from "lucide-react";
import Link from "next/link";

export default function SoicalLinks() {
    return (
        <div className="flex gap-4">
            <Link
                href="mailto:abdullah.abosido2002@gmail.com.com"
                className="bg-gray-800 hover:bg-purple-900 p-3 rounded-full transition-colors"
            >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
            </Link>
            <Link href="https://github.com/aboodsido" className="bg-gray-800 hover:bg-purple-900 p-3 rounded-full transition-colors">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
            </Link>
            <Link href="https://www.linkedin.com/in/abdullahsido/" className="bg-gray-800 hover:bg-purple-900 p-3 rounded-full transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
            </Link>
        </div>
    )
}