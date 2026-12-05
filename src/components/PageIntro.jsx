// Plain page header: title and one line of text on a sand band. (No icon box.)
function PageIntro({ title, text, eyebrow }) {
  return (
    <div className="border-b border-border bg-sand">
      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12">
        {eyebrow && <p className="text-sm font-medium text-text-muted">{eyebrow}</p>}
        <h1 className="text-3xl font-semibold text-text-primary sm:text-4xl">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-base leading-7 text-text-secondary">{text}</p>}
      </div>
    </div>
  );
}

export default PageIntro;
