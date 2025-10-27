import { Button } from "@/components/ui/button"

interface FooterProps {
  logo: React.ReactNode
  brandName: string
  socialLinks: Array<{
    icon: React.ReactNode
    href: string
    label: string
  }>
  mainLinks: Array<{
    href: string
    label: string
  }>
  legalLinks: Array<{
    href?: string
    label: string
    onClick?: () => void
  }>
  copyright: {
    text: React.ReactNode
    license?: string
  }
}

export function Footer({
  logo,
  brandName,
  socialLinks,
  mainLinks,
  legalLinks,
  copyright,
}: FooterProps) {
  return (
    <footer className="pb-6 pt-0 lg:pb-8 lg:pt-0 -mt-16 lg:-mt-20">
      <div className="px-4 lg:px-8">
        <div className="md:flex md:items-start md:justify-between">
          <a
            href="/"
            className="flex items-center justify-center md:justify-start gap-x-2"
            aria-label={brandName}
          >
            {logo}
            <span className="font-bold text-xl">{brandName}</span>
          </a>
          <ul className="flex list-none mt-6 md:mt-0 space-x-3 justify-center md:justify-start">
            {socialLinks.map((link, i) => (
              <li key={i}>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-10 w-10 rounded-full"
                  asChild
                >
                  <a href={link.href} target="_blank" aria-label={link.label}>
                    {link.icon}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t mt-6 pt-6 md:mt-4 md:pt-8 lg:flex lg:items-center lg:justify-between">
          {mainLinks.length > 0 && (
            <nav className="lg:mt-0">
              <ul className="list-none flex flex-wrap -my-1 -mx-2">
                {mainLinks.map((link, i) => (
                  <li key={i} className="my-1 mx-2 shrink-0">
                    <a
                      href={link.href}
                      className="text-sm text-primary underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className={`mt-6 lg:mt-0 ${mainLinks.length > 0 ? '' : 'lg:order-2'}`}>
            <ul className="list-none flex flex-wrap justify-center lg:justify-start -my-1 -mx-3">
              {legalLinks.map((link, i) => (
                <li key={i} className="my-1 mx-3 shrink-0">
                  {link.onClick ? (
                    <button
                      onClick={link.onClick}
                      className="text-sm text-muted-foreground underline-offset-4 hover:underline cursor-pointer"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className={`mt-6 text-sm leading-6 text-muted-foreground lg:mt-0 text-center lg:text-left ${mainLinks.length > 0 ? '' : 'lg:order-1'}`}>
            <div>{copyright.text}</div>
            {copyright.license && <div>{copyright.license}</div>}
          </div>
        </div>
      </div>
    </footer>
  )
}
