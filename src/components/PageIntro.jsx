// Calm page header used by the tool / guide pages: a small icon, a title and one line of text.
function PageIntro({ icon: Icon, title, text }) {
  return (
    <div className="border-b border-border bg-primary-50/60">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-primary-600 ring-1 ring-border">
          <Icon size={22} strokeWidth={1.8} />
        </span>
        <h1 className="mt-4 text-2xl font-semibold text-text-primary sm:text-3xl">{title}</h1>
        {text && <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">{text}</p>}
      </div>
    </div>
  );
}

export default PageIntro;
