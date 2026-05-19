import Image from "next/image";
import { bookConfig } from "@/config/book";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              {bookConfig.title}
            </h1>
            <p className="mt-4 text-xl text-gray-600">{bookConfig.subtitle}</p>
            <p className="mt-6 text-base text-gray-700 leading-relaxed">
              {bookConfig.synopsis}
            </p>
            <div className="mt-8 flex gap-4">
              {bookConfig.preOrder.enabled && (
                <a
                  href={bookConfig.preOrder.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                >
                  {bookConfig.preOrder.buttonText}
                </a>
              )}
              <a
                href="#about"
                className="inline-block px-8 py-3 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:border-gray-900 transition"
              >
                Meer informatie
              </a>
            </div>
            <div className="mt-8 text-sm text-gray-600">
              <p>Verschijnt: {new Date(bookConfig.releaseDate).toLocaleDateString("nl-NL", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}</p>
              <p>ISBN: {bookConfig.isbn}</p>
            </div>
          </div>

          {/* Cover Image */}
          <div className="relative h-96 sm:h-full">
            <Image
              src={bookConfig.coverImage}
              alt={bookConfig.title}
              fill
              className="object-cover rounded-lg shadow-lg"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-50 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Over dit boek</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed">
              {bookConfig.synopsis}
            </p>
            <p className="text-gray-700 leading-relaxed mt-6">
              TODO: Voeg hier meer inhoud in over het boek, structuur, thema's, etc.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Klaar om te beginnen?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Pre-order {bookConfig.title} en ontvang het eerste uit je handen.
          </p>
          {bookConfig.preOrder.enabled && (
            <a
              href={bookConfig.preOrder.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              {bookConfig.preOrder.buttonText}
            </a>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact</h2>
        <p className="text-gray-700 mb-4">
          Vragen of opmerkingen? Neem contact op!
        </p>
        <p className="text-gray-600">
          Email: <a href="mailto:contact@example.com" className="text-blue-600 hover:underline">
            contact@example.com
          </a>
        </p>
      </section>
    </div>
  );
}
