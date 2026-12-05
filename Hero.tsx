import { ArrowDownLeft, ArrowLeft } from 'lucide-react';
export default function Hero() {
  return <section className="hero" id="home">
    <div className="hero-copy">
      <span className="eyebrow">
        <i /> GOOD THINGS, EVERY DAY
        </span><h1>Small details.<br />
        <em>Big difference.</em>
        </h1>
        <p>Thoughtful picks for your home and everyday life. Made to last, designed to love, and priced just right.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#products">Explore the collection <ArrowLeft size={16} /></a>
          <a className="text-link" href="#story">Meet Mustafa <ArrowDownLeft size={15} /></a></div>
          <div className="hero-proof"><div className="avatar-stack">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=70&q=75" alt="" />
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=70&q=75" alt="" />
            <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=70&q=75" alt="" /></div>
            <div><strong>2,400+</strong><span>happy customers and counting</span></div></div></div>
            <div className="hero-visual">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90" alt="Warm living room with simple, elegant design" />
              <div className="hero-overlay" />
              <div className="hero-caption"><small>THE SEASONAL EDIT</small><strong>A calmer space. A brighter day.</strong></div>
              <div className="hero-sticker"><small>FROM</small><b>199</b><small>EGP</small></div></div></section>;
}
