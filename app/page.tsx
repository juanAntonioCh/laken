"use client"

import { useState } from "react"
import { ChevronDown, User, Search, ShoppingCart, Instagram, Facebook, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-black text-white text-center py-2 text-sm font-light tracking-wide">
        ENVÍO GRATUITO A PARTIR DE 39,99€
      </div>

      {/* Secondary Navigation */}
      <div className="bg-stone-700 text-white px-8 py-3 text-sm flex justify-between items-center">
        <div className="flex gap-8">
          <a href="#" className="hover:text-amber-300 transition">
            Tienda Oficial
          </a>
          <a href="#" className="hover:text-amber-300 transition">
            Envíos
          </a>
          <a href="#" className="hover:text-amber-300 transition">
            Devoluciones
          </a>
          <a href="#" className="hover:text-amber-300 transition">
            Contacto
          </a>
        </div>
        <div className="flex gap-6 items-center">
          <a href="#" className="hover:text-amber-300 transition">
            <Instagram size={18} />
          </a>
          <a href="#" className="hover:text-amber-300 transition">
            <Facebook size={18} />
          </a>
          <a href="#" className="hover:text-amber-300 transition">
            <Linkedin size={18} />
          </a>
          <div className="flex items-center gap-2 pl-6 border-l border-stone-500">
            <span>🇪🇸</span>
            <span>Español</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <nav className="bg-white border-b border-stone-200 px-8 py-5">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="text-3xl font-bold text-stone-800">LAKEN</div>
            <div className="text-xs text-stone-600 font-light leading-tight">
              <div>🇪🇸 Spain</div>
              <div className="font-semibold">1912</div>
            </div>
          </div>

          {/* Center Navigation */}
          <div className="flex gap-10 items-center">
            <div className="relative group">
              <button className="flex items-center gap-2 font-semibold text-stone-900 hover:text-amber-700 transition">
                TIENDA
                <ChevronDown size={16} />
              </button>
            </div>
            <a href="#" className="font-semibold text-stone-900 hover:text-amber-700 transition">
              PERSONALIZACIÓN
            </a>
            <a href="#" className="font-semibold text-stone-900 hover:text-amber-700 transition">
              NOVEDADES
            </a>
            <div className="relative group">
              <button className="flex items-center gap-2 font-semibold text-stone-900 hover:text-amber-700 transition">
                SOBRE LAKEN
                <ChevronDown size={16} />
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex gap-6 items-center">
            <button className="text-stone-900 hover:text-amber-700 transition">
              <User size={20} />
            </button>
            <button className="text-stone-900 hover:text-amber-700 transition">
              <Search size={20} />
            </button>
            <button className="text-stone-900 hover:text-amber-700 transition">
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Generated Image */}
      <div
        className="relative w-full h-[700px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JU0SdhPOskFTS0ARFHSMGywe9xnoqS.png')`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 w-full flex flex-col items-center justify-end pb-24">
          <h1
            className="text-6xl md:text-7xl font-bold text-white mb-4"
            style={{ textShadow: "3px 5px 15px rgba(0,0,0,0.6)" }}
          >
            Esencia de otoño
          </h1>
          <p
            className="text-lg md:text-xl text-white mb-10 font-light"
            style={{ textShadow: "2px 3px 10px rgba(0,0,0,0.5)" }}
          >
            Diseño, sostenibilidad y calidez
          </p>
          <Button className="bg-amber-200 text-stone-900 font-bold px-12 py-3 rounded-full hover:bg-amber-300 transition text-base tracking-widest shadow-lg">
            AUTUMN COLLECTION
          </Button>
        </div>
      </div>

      {/* Featured Products Section */}
      <section className="bg-stone-50 py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-stone-900 text-center mb-4">Colección Premium</h2>
          <p className="text-center text-stone-700 mb-12 text-lg">
            Descubre nuestros productos diseñados para la aventura y la sostenibilidad
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition">
                <div className="h-64 bg-gradient-to-br from-stone-400 to-stone-600"></div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-stone-900 mb-2">Producto Premium</h3>
                  <p className="text-stone-600 text-sm mb-4">Crafted with quality and sustainability in mind</p>
                  <Button className="w-full bg-stone-900 text-white hover:bg-stone-800">Ver Detalle</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <h3 className="text-2xl font-bold text-amber-700 mb-3">Diseño</h3>
              <p className="text-stone-700">Productos elegantes y funcionales para tu estilo de vida</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-amber-700 mb-3">Sostenibilidad</h3>
              <p className="text-stone-700">Comprometidos con el medio ambiente desde 1912</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-amber-700 mb-3">Calidez</h3>
              <p className="text-stone-700">Calidad que perdura en el tiempo</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
