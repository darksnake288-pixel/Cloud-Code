'use client'
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Navbar(){
    const pathname = usePathname();
    const isActive =(path:string)=>{
        return pathname === path ? "text-primary" : "text-navbar-500"
    }
    return(
        <nav className="flex flex-row justify-around w-full h-17 gap-15 backdrop-blur-sm bg-navbar-500/35 py-6 px-[140px]">
            <div className="flex flex-row gap-4">
                {/**Logo */}
                <Image src="/Logo/Vaultmark.png" width={32} height={32} alt="logo" className="w-8 h-8"/>
                <h1 className="text-[18px] font-semibold font-[Geist]">DevSnippets Vault</h1>
            </div>
            <div className="">
                {/**Bar */}
                <ul className="flex flex-row gap-4 w-[245px] h-[36px] hover:cursor-pointer">
                    <li><Link href="/" className={isActive("/")}>Home</Link></li>
                    <li><Link href="/items" className={isActive("/items")}>All Snippets</Link></li>
                    <li><Link href="/about" className={isActive("/about")}>About</Link></li>
                </ul>
            </div>
        </nav>
    )
}