import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Send, MapPin, Facebook, Instagram, Youtube, Mail } from 'lucide-react';
import { businessInfo } from '@/data/business';

const Footer = () => {
  const { t } = useTranslation();

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/products', label: t('nav.products') },
    { path: '/services', label: t('nav.services') },
    { path: '/marketplace', label: t('nav.marketplace') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', url: '#', comingSoon: true },
    { icon: Instagram, label: 'Instagram', url: '#', comingSoon: true },
    { icon: Youtube, label: 'YouTube', url: '#', comingSoon: true },
    { icon: Mail, label: 'Email', url: '#', comingSoon: true },
  ];

  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="font-display text-2xl font-semibold text-foreground">
                Donoxon
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              {businessInfo.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {t('about.established')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-foreground">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-foreground">
              {t('footer.contactInfo')}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${businessInfo.phoneClean}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {businessInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={businessInfo.telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Send className="h-4 w-4" />
                  {businessInfo.telegram}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Bukhara, Uzbekistan</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-foreground">
              {t('footer.followUs')}
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <div key={social.label} className="relative group">
                  <button
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={social.label}
                    disabled={social.comingSoon}
                  >
                    <social.icon className="h-4 w-4" />
                  </button>
                  {social.comingSoon && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {t('footer.comingSoon')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Donoxon. {t('footer.rights')}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
