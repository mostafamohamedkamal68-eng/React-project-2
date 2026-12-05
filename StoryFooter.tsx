import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AtSign, Share2, Mail } from 'lucide-react';
export default function StoryFooter() {
 const [email, setEmail] = useState(''); const [sent, setSent] = useState(false);
 function submit(e) { e.preventDefault(); if (email.trim()) setSent(true); }
 return <>
 <section className="story-section" id="story">
    <div className="story-image">
<img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85" alt="Thoughtfully chosen details in a calm home" loading="lazy" /></div>
<div className="story-copy">
    <span className="eyebrow">FROM OUR HOME TO YOURS</span><h2>Every piece has<br /><em>a story behind it.</em>
    </h2><p>We believe the things around us shape how our days feel. That is why we choose every piece with the same care we would bring to our own homes.</p>
    <Link to="/about" className="text-link">A little more about Mustafa <ArrowLeft size={16} /></Link></div></section>
    <footer className="site-footer" id="footer">
        <div className="newsletter"><div><span className="eyebrow">A NOTE FROM US, NOW AND THEN</span><h2>Good things in your <em>inbox.</em></h2><p>New arrivals, thoughtful ideas, and the occasional little offer.</p></div>
    <form className="newsletter-form" onSubmit={submit}>
    <label className="sr-only" htmlFor="email">Email address</label><Mail size={17} />
    <input id="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" />
    <button aria-label="Subscribe"><ArrowLeft size={18} /></button>{sent && <span className="newsletter-success">Thanks! You are on the list.</span>}</form></div>
    <div className="footer-bottom"><Link className="brand footer-brand" to="/">
    <span className="brand-mark">M</span><span className="brand-name">MUSTAFA<small>Everyday, thoughtfully picked</small>
    </span></Link><p>© 2026 Mustafa. Made with care in Egypt.</p><div className="social-links"><a href="#footer" aria-label="Instagram"><AtSign size={18} /></a><a href="#footer" aria-label="Share"><Share2 size={18} /></a></div></div></footer></>;
}
