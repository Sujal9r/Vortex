import Navbar from '../components/Navbar';
import Section1 from '../components/Header';
import Section2 from '../components/Section2';
import Slider from '../components/Slider';
import Section4 from '../components/Commitments';
import Section5 from '../components/Section5';
import Section6 from '../components/Section6';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div>
      <Navbar />
      <Section1 />
      <Section2 />
      <Slider />
      <Section4 />
      <Section5 />
      <Section6 />
      <Footer />
    </div>
  );
}
