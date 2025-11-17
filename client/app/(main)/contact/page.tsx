import ContactForm from "@/components/pages/contactPage/contactForm"
import ContactHero from "@/components/pages/contactPage/contactHero"
import ContactInfo from "@/components/pages/contactPage/contactInfo"

export default function ContactPage () {
    return(
        <>
            <ContactHero />
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <ContactInfo />
                <ContactForm />
                </div>
            </section>
        </>
    )
}