import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Building, Calculator, Shield, TrendingUp, Wallet } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="text-5xl md:text-7xl mb-6">🦛</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Hipoteca
            <span className="text-purple-600">.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
            Plataforma de inversión inmobiliaria respaldada por blockchain para democratizar el acceso a préstamos
            hipotecarios en Bolivia
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/marketplace">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                Explorar Oportunidades
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/calculadora">
              <Button size="lg" variant="outline">
                Calculadora de Inversión
                <Calculator className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          <div className="mt-8">
            <Badge variant="outline" className="bg-white/50 backdrop-blur-sm">
              ⚡ Powered by Scaffold-ETH
            </Badge>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">¿Por qué elegir Hipoteca?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-purple-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Altos Retornos</h3>
                <p className="text-gray-600">
                  Obtén rendimientos superiores al 10% anual respaldados por garantías inmobiliarias reales.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-blue-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Seguridad Blockchain</h3>
                <p className="text-gray-600">
                  Todas las transacciones son registradas en blockchain para máxima transparencia y seguridad.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-green-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Building className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Propiedades Verificadas</h3>
                <p className="text-gray-600">
                  Cada propiedad pasa por un riguroso proceso de verificación legal y valoración profesional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">¿Cómo Funciona?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Hipoteca conecta propietarios que buscan financiamiento con inversores que buscan rendimientos atractivos
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 rounded-full bg-purple-100 text-purple-600 w-10 h-10 flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Propietarios solicitan préstamos</h3>
                    <p className="text-gray-600">
                      Los propietarios ponen su propiedad como garantía y solicitan financiamiento a tasas competitivas.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 rounded-full bg-purple-100 text-purple-600 w-10 h-10 flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Verificamos y tokenizamos</h3>
                    <p className="text-gray-600">
                      Nuestro equipo verifica la propiedad y crea un contrato inteligente respaldado por la garantía.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 rounded-full bg-purple-100 text-purple-600 w-10 h-10 flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Inversores financian</h3>
                    <p className="text-gray-600">
                      Los inversores pueden participar desde 100 USDT y recibir pagos mensuales de capital e intereses.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 rounded-full bg-purple-100 text-purple-600 w-10 h-10 flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Blockchain garantiza transparencia</h3>
                    <p className="text-gray-600">
                      Todos los pagos y transacciones son registrados en la blockchain para máxima transparencia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="Plataforma Hipoteca"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Comienza a invertir hoy mismo</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Únete a cientos de inversores que ya están obteniendo rendimientos superiores al 10% anual
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/auth/register">
              <Button size="lg" variant="secondary">
                Crear Cuenta
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">
                <Wallet className="mr-2 h-5 w-5" />
                Conectar Wallet
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🦛</span>
                <span className="font-bold text-xl text-white">Hipoteca</span>
              </div>
              <p className="text-sm">
                Plataforma de inversión inmobiliaria respaldada por blockchain para democratizar el acceso a préstamos
                hipotecarios en Bolivia.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Plataforma</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/marketplace" className="hover:text-white">
                    Marketplace
                  </Link>
                </li>
                <li>
                  <Link href="/calculadora" className="hover:text-white">
                    Calculadora
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/investor" className="hover:text-white">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-white">
                    Documentación
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Preguntas Frecuentes
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-white">
                    Términos de Servicio
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Política de Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
            <p>© 2023 Hipoteca. Todos los derechos reservados.</p>
            <div className="mt-2">
              <span className="text-xs bg-gray-800 px-2 py-1 rounded">⚡ Powered by Scaffold-ETH</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
