import Hero from '@/components/sections/Hero';
import TrustStats from '@/components/sections/TrustStats';
import About from '@/components/sections/About';
import Specializations from '@/components/sections/Specializations';
import Treatments from '@/components/sections/Treatments';
import Education from '@/components/sections/Education';
import Testimonials from '@/components/sections/Testimonials';
import Appointment from '@/components/sections/Appointment';
import FAQ from '@/components/sections/FAQ';

export default function Home() {
    return (
        <>
            <Hero />
            <TrustStats />
            <About />
            <Specializations />
            <Treatments />
            <Education />
            <Testimonials />
            <Appointment />
            <FAQ />
        </>
    );
}
