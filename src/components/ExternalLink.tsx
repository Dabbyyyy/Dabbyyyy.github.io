type ExternalLinkProps = { href: string; children: string }

/** A link to another site. It opens in a new tab. */
function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default ExternalLink
